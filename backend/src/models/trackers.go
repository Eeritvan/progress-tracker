package models

import "github.com/google/uuid"

type Tracker struct {
	ID            uuid.UUID `json:"id"`
	Title         string    `json:"title"`
	Description   *string   `json:"description,omitempty"`
	CompletedDays *any      `json:"completedDays,omitempty"`
}

type AddTracker struct {
	Title       string  `json:"title" validate:"required,max=100"`
	Description *string `json:"description,omitempty" validate:"omitempty,min=1,max=1000"`
}

type EditTracker struct {
	Title       *string `json:"title,omitempty" validate:"omitempty,min=1,max=100"`
	Description *string `json:"description,omitempty" validate:"omitempty,min=1,max=1000"`
}
