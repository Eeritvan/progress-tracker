package api

import (
	"fmt"
	"net/http"
	"os"
	"time"

	"github.com/eeritvan/progress-tracker/src/models"
	"github.com/eeritvan/progress-tracker/src/sqlc"
	"github.com/eeritvan/progress-tracker/src/utils"
	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
	"github.com/labstack/echo/v5"
	"github.com/pquerna/otp/totp"
	"golang.org/x/crypto/bcrypt"
)

// (POST /auth/login)
func (s *Server) Login(c *echo.Context) error {
	body := new(models.Login)
	if err := c.Bind(&body); err != nil {
		return c.JSON(http.StatusBadRequest, nil)
	}

	if err := c.Validate(body); err != nil {
		return c.JSON(http.StatusBadRequest, nil)
	}

	ctx := c.Request().Context()
	queryRes, _ := s.queries.Login(ctx, body.Name)

	if err := bcrypt.CompareHashAndPassword([]byte(queryRes.PasswordHash), []byte(body.Password)); err != nil {
		return c.JSON(http.StatusUnauthorized, nil)
	}

	jwtToken, err := utils.GenerateJWT(queryRes.ID.String())
	if err != nil {
		return c.JSON(http.StatusInternalServerError, nil)
	}

	jwtCookie := utils.CreateJWTCookie(jwtToken)
	c.SetCookie(jwtCookie)

	resp := models.UserCredentials{
		ID:   queryRes.ID,
		Name: queryRes.Name,
	}

	return c.JSON(http.StatusOK, resp)
}

// (POST /auth/signup)
func (s *Server) Signup(c *echo.Context) error {
	body := new(models.Signup)
	if err := c.Bind(&body); err != nil {
		return c.JSON(http.StatusBadRequest, nil)
	}

	if err := c.Validate(body); err != nil {
		return c.JSON(http.StatusBadRequest, nil)
	}

	hashedPW, err := bcrypt.GenerateFromPassword([]byte(body.Password), 12)
	if err != nil {
		return c.JSON(http.StatusInternalServerError, nil)
	}

	ctx := c.Request().Context()
	queryRes, err := s.queries.Signup(ctx, sqlc.SignupParams{
		Name:         body.Name,
		PasswordHash: string(hashedPW),
	})

	jwtToken, err := utils.GenerateJWT(queryRes.ID.String())
	if err != nil {
		return c.JSON(http.StatusInternalServerError, nil)
	}

	jwtCookie := utils.CreateJWTCookie(jwtToken)
	c.SetCookie(jwtCookie)

	resp := models.UserCredentials{
		ID:   queryRes.ID,
		Name: queryRes.Name,
	}

	return c.JSON(http.StatusCreated, resp)
}

// (POST /totp/enable)
// TODO: verify that totp is not enabled already
func (s *Server) TotpEnable(c *echo.Context) error {
	userId, err := utils.GetUserID(c)
	if err != nil {
		return nil
	}

	key, err := totp.Generate(totp.GenerateOpts{
		Issuer:      "void",
		AccountName: "#TODO",
	})
	if err != nil {
		return c.JSON(http.StatusInternalServerError, nil)
	}

	// TODO: userId or not ???
	JWTkey := os.Getenv("JWT_KEY")
	secretKey := []byte(JWTkey)
	token := jwt.NewWithClaims(jwt.SigningMethodHS256,
		jwt.MapClaims{
			"totpSecret": key.Secret(),
			"userId":     userId.String(),
			"exp":        time.Now().Add(time.Hour * 1).Unix(),
		})

	returnToken, err := token.SignedString(secretKey)
	if err != nil {
		return c.JSON(http.StatusInternalServerError, nil)
	}

	resp := models.EnableTotp{
		TotpSecret:        key.Secret(),
		VerificationToken: returnToken,
	}

	return c.JSON(http.StatusOK, resp)
}

func (s *Server) TotpEnableVerify(c *echo.Context) error {
	body := new(models.EnableTotpVerify)
	if err := c.Bind(&body); err != nil {
		return c.JSON(http.StatusBadRequest, nil)
	}

	if err := c.Validate(body); err != nil {
		return c.JSON(http.StatusBadRequest, nil)
	}

	JWTkey := os.Getenv("JWT_KEY")
	secretKey := []byte(JWTkey)
	token, err := jwt.Parse(body.VerificationToken, func(token *jwt.Token) (any, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, fmt.Errorf("unexpected signing method: %v", token.Header["alg"])
		}
		return []byte(secretKey), nil
	})

	if err != nil || !token.Valid {
		return c.JSON(http.StatusUnauthorized, nil)
	}

	claims, ok := token.Claims.(jwt.MapClaims)
	if !ok {
		return c.JSON(http.StatusInternalServerError, nil)
	}

	totpSecret, _ := claims["totpSecret"].(string)
	userId, _ := claims["userId"].(string)

	userUUID := c.Get("userId").(uuid.UUID)

	if userId != userUUID.String() {
		fmt.Println(err)
		return c.JSON(http.StatusForbidden, nil)
	}

	isValid := totp.Validate(body.Code, totpSecret)

	if !isValid {
		return c.JSON(http.StatusUnauthorized, nil)
	}

	codes := make([]string, 5)
	for i := range len(codes) {
		code := utils.GenerateRecoveryCode()
		codes[i] = code
	}

	hashedCodes, err := utils.HashRecoveryCodes(codes)

	ctx := c.Request().Context()
	tx, err := s.pool.Begin(ctx)
	if err != nil {
		return err
	}
	defer tx.Rollback(ctx)
	qtx := s.queries.WithTx(tx)

	if err := qtx.ClearRecoveryCodes(ctx, userUUID); err != nil {
		return c.JSON(http.StatusInternalServerError, nil)
	}
	if err := qtx.InsertRecoveryCodes(ctx, sqlc.InsertRecoveryCodesParams{
		UserID:  userUUID,
		Column2: hashedCodes,
	}); err != nil {
		return c.JSON(http.StatusInternalServerError, nil)
	}
	if _, err := qtx.EnableTotp(ctx, sqlc.EnableTotpParams{
		Totp: totpSecret,
		ID:   userUUID,
	}); err != nil {
		return c.JSON(http.StatusInternalServerError, nil)
	}
	tx.Commit(ctx)

	resp := models.RecoveryCodes{
		RecoveryCodes: codes,
	}

	return c.JSON(http.StatusOK, resp)
}

// (PATCH /totp/disable)
func (s *Server) TotpDisable(c *echo.Context) error {
	body := new(models.Totp)
	if err := c.Bind(&body); err != nil {
		return c.JSON(http.StatusBadRequest, nil)
	}

	if err := c.Validate(body); err != nil {
		return c.JSON(http.StatusBadRequest, nil)
	}

	userId := c.Get("userId").(uuid.UUID)

	ctx := c.Request().Context()
	queryResp, err := s.queries.GetTotpSecret(ctx, userId)
	if err != nil {
		return c.JSON(http.StatusInternalServerError, false)
	}

	isValid := totp.Validate(body.Code, queryResp.Totp)

	if !isValid {
		return c.JSON(http.StatusUnauthorized, false)
	}

	tx, err := s.pool.Begin(ctx)
	if err != nil {
		return err
	}
	defer tx.Rollback(ctx)
	qtx := s.queries.WithTx(tx)

	if _, err := qtx.DisableTotp(ctx, userId); err != nil {
		return c.JSON(http.StatusInternalServerError, false)
	}
	if err := qtx.ClearRecoveryCodes(ctx, userId); err != nil {
		return c.JSON(http.StatusInternalServerError, false)
	}
	tx.Commit(ctx)

	return c.JSON(http.StatusOK, true)
}

// (POST /totp/authenticate)
func (s *Server) TotpAuthenticate(c *echo.Context) error {
	body := new(models.EnableTotpVerify)
	if err := c.Bind(&body); err != nil {
		return c.JSON(http.StatusBadRequest, nil)
	}

	if err := c.Validate(body); err != nil {
		return c.JSON(http.StatusBadRequest, nil)
	}

	JWTkey := os.Getenv("JWT_KEY")
	secretKey := []byte(JWTkey)
	token, err := jwt.Parse(body.VerificationToken, func(token *jwt.Token) (any, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, fmt.Errorf("unexpected signing method: %v", token.Header["alg"])
		}
		return []byte(secretKey), nil
	})

	if err != nil || !token.Valid {
		return c.JSON(http.StatusUnauthorized, nil)
	}

	claims, ok := token.Claims.(jwt.MapClaims)
	if !ok {
		return c.JSON(http.StatusInternalServerError, nil)
	}

	userIdStr, _ := claims["userId"].(string)

	userUUID, err := uuid.Parse(userIdStr)
	if err != nil {
		fmt.Println(err)
		return c.JSON(http.StatusInternalServerError, nil)
	}

	ctx := c.Request().Context()
	queryResp, err := s.queries.GetTotpSecret(ctx, userUUID)
	if err != nil {
		fmt.Println(err)
		return c.JSON(http.StatusInternalServerError, false)
	}

	isValid := totp.Validate(body.Code, queryResp.Totp)

	if !isValid {
		return c.JSON(http.StatusUnauthorized, nil)
	}

	jwtToken, err := utils.GenerateJWT(queryResp.ID.String())
	if err != nil {
		return c.JSON(http.StatusInternalServerError, nil)
	}

	resp := models.UserCredentials{
		Name: queryResp.Name,
	}

	jwtCookie := utils.CreateJWTCookie(jwtToken)
	c.SetCookie(jwtCookie)
	return c.JSON(http.StatusOK, resp)
}

// (POST /auth/logout)
func (s *Server) Logout(c *echo.Context) error {
	jwtCookie := utils.DeleteJWTCookie()
	c.SetCookie(jwtCookie)

	return c.NoContent(http.StatusNoContent)
}
