import { LoginPage } from '../pages/LoginPage'
import { HomePage } from '../pages/HomePage'
import { NotePage } from '../pages/NotePage'
import { BASE_URL, LOGIN_PATH, EMAIL, PASSWORD, NOTE_TITLE, NOTE_BODY } from '../support/constants'

describe('Task 5 - Evernote Note Flow (GUI)', () => {
  const login = new LoginPage()
  const home = new HomePage()
  const note = new NotePage()

  it('Login, create note, logout, login again, verify note exists', () => {
    // Login
    login.visit(BASE_URL, LOGIN_PATH)
         .typeEmail(EMAIL)
         .clickContinue()
         .typePasswordAndSubmit(PASSWORD)
    home.assertLoaded()

    // Create note
    home.createNewNote()
    note.writeNote(NOTE_TITLE, NOTE_BODY)
        .verifyNoteInList(NOTE_TITLE)

    // Logout
    home.logout()

    // Login again & verify note appears
    login.visit(BASE_URL, LOGIN_PATH)
         .typeEmail(EMAIL)
         .clickContinue()
         .typePasswordAndSubmit(PASSWORD)
    note.verifyNoteInList(NOTE_TITLE)
  })
})
