/\*
App structure

AppLayout

- Header
  -logo
  -NavBar
  -Home
  -AboutUs
  -Cart

- Body
  -Search
  -ResCardContainer
  -ResCard
- Footer
  \*/

Two types of Export and Imports

Default Import/Export

export default 'component'
Import component from "components path"

Named Import/Export

export const component
import {component} from "components path"

**\***-\*\*\*
How to create UserContext

import createContext from React

const userContext = createContext({
user:"pralhad"
})

to use this context by help of hooks

import useContext from react

const {user} = useContext(userContext)

If you want to apply context on whole app then
wrap your all components in root level with userContext.Provider

<userContext.Provider value={{logedInUser: "Sachin"}}

<Body/>
<Header/>
<userContext.Provider>

# Setting up Testing in our app

- Install react testing loabrary
- Installed Jest
- Installed Bebel dependancies
- Configure Bebel
- Configure Parcel config file to disable default bebel transpilation
- Jest - npx jest init
- Install Jsdom library
- Install @bebel/preset-react - to make jsx work in the test cases
- Include @bebel/present-react inside my bebel config
- npm i -D @testing-library/jest-dom
