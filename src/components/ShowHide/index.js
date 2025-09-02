// Write your code here
import {Component} from 'react'
import './index.css'

class ShowHide extends Component {
  state = {
    isFirstNameDisplayed: false,
    isLastNameDisplayed: false,
    firstName: 'Joe',
    lastName: 'Jonas',
  }

  toggleFirstName = () => {
    this.setState(prevState => ({
      isFirstNameDisplayed: !prevState.isFirstNameDisplayed,
    }))
  }

  toggleLastName = () => {
    this.setState(prevState => ({
      isLastNameDisplayed: !prevState.isLastNameDisplayed,
    }))
  }

  render() {
    const {isFirstNameDisplayed, isLastNameDisplayed, firstName, lastName} =
      this.state
    return (
      <div className="bg-container">
        <h1 className="heading">Show/Hide </h1>
        <div className="button-container">
          <button
            type="button"
            className="button"
            onClick={this.toggleFirstName}
          >
            Show/Hide Firstname
          </button>
          <button
            type="button"
            className="button"
            onClick={this.toggleLastName}
          >
            Show/Hide Lastname
          </button>
        </div>
        <div>
          {isFirstNameDisplayed && (
            <div className="name-container">
              <p>{firstName}</p>
            </div>
          )}
          {isLastNameDisplayed && (
            <div className="name-container">
              <p>{lastName}</p>
            </div>
          )}
        </div>
      </div>
    )
  }
}

export default ShowHide
