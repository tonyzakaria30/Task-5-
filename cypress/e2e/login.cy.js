import { LoginPage } from '../pages/LoginPage'
import { HomePage } from '../pages/HomePage'
import { BASE_URL, LOGIN_PATH, EMAIL, PASSWORD } from '../support/constants'

describe('Task 5 - Evernote Login Tests (GUI)', () => {
  const login = new LoginPage()
  const home = new HomePage()

  it('Unsuccessful login with invalid credentials', () => {
    login.visit(BASE_URL, LOGIN_PATH)
         .typeEmail('wrong@example.com')
         .clickContinue()
         .typePasswordAndSubmit('wrongpass')
    login.expectError()
  })

  it('Successful login with valid credentials', () => {
    login.visit(BASE_URL, LOGIN_PATH)
         .typeEmail(EMAIL)
         .clickContinue()
         .typePasswordAndSubmit(PASSWORD)
    home.assertLoaded()
  })
})
