import {Component} from 'react'
import Loader from 'react-loader-spinner'
import VaccinationByAge from '../VaccinationByAge'
import VaccinationByGender from '../VaccinationByGender'
import VaccinationCoverage from '../VaccinationCoverage'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import './index.css'

const statusList = {
  initial: 'INITIAL',
  inProcess: 'IN_PROCESS',
  failure: 'FAILURE',
  success: 'SUCCESS',
}
class CowinDashboard extends Component {
  state = {responseStatus: statusList.initial, apiData: []}

  componentDidMount() {
    this.getVaccineData()
  }

  getVaccineData = async () => {
    this.setState({responseStatus: statusList.inProcess})
    const url = 'https://apis.ccbp.in/covid-vaccination-data'
    const response = await fetch(url)
    if (response.ok === true) {
      const data = await response.json()
      const stucturedData = {
        last7DaysVaccination: data.last_7_days_vaccination,
        vaccinationByAge: data.vaccination_by_age,
        vaccinationByGender: data.vaccination_by_gender,
      }

      this.setState({
        responseStatus: statusList.success,
        apiData: stucturedData,
      })
    } else {
      this.setState({responseStatus: statusList.failure})
    }
  }

  renderInProcess = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height={80} width={80} />
    </div>
  )

  renderFailureView = () => (
    <div className="failure-view-container">
      <img
        className="failure-image"
        alt="failure view"
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
      />
      <h1 className="failure-title">Something went wrong</h1>
    </div>
  )

  renderSuccessView = () => {
    const {apiData} = this.state
    const {
      last7DaysVaccination,
      vaccinationByAge,
      vaccinationByGender,
    } = apiData
    return (
      <ul className="un-list">
        <li className="list-item">
          <VaccinationCoverage details={last7DaysVaccination} />
        </li>
        <li className="list-item">
          <VaccinationByGender details={vaccinationByGender} />
        </li>
        <li className="list-item">
          <VaccinationByAge details={vaccinationByAge} />
        </li>
      </ul>
    )
  }

  renderDashBoard = () => {
    const {responseStatus} = this.state
    switch (responseStatus) {
      case statusList.inProcess:
        return this.renderInProcess()
      case statusList.failure:
        return this.renderFailureView()
      case statusList.success:
        return this.renderSuccessView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="app-container">
        <nav className="nav-bar">
          <img
            className="website-logo"
            alt="website logo"
            src="https://assets.ccbp.in/frontend/react-js/cowin-logo.png"
          />
          <h1 className="app-title">Co-WIN</h1>
        </nav>
        <h1 className="heading">CoWIN Vaccination in India</h1>
        {this.renderDashBoard()}
      </div>
    )
  }
}

export default CowinDashboard
