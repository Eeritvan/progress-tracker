// import { Link, Route, Switch } from 'wouter'
// import Selector from './Selector'
// import Login from './Login'
// import Register from './Register'
// import useSkipSlice from '@/lib/store/skippedAuthStore'

import Login from "./Login"
import Register from "./Register"

const Authentication = () => {
  // const setSkip = useSkipSlice((state) => state.setSkip)

  return (
    <>
      {/*<Selector>
        <Link to='/login'> Login </Link>
        <Link to='/register'> Register </Link>
      </Selector>*/}
      {/*<Switch>
        <Route path='/login' component={Login}/>
        <Route path='/register' component={Register}/>
      </Switch>*/}

      {/*<Login />
      <Register />*/}
      <br />
      {/*<button
        class="cursor-pointer"
        // onClick={() => setSkip()}
      >
        Try without logging in!
      </button>*/}
    </>
  )
}

export default Authentication
