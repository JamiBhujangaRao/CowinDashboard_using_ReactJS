import {Component} from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
  ResponsiveContainer,
} from 'recharts'

import './index.css'

class VaccinationCoverage extends Component {
  DataFormatter = number => {
    if (number > 1000) {
      return `${(number / 1000).toString()}k`
    }
    return number.toString()
  }

  render() {
    const {details} = this.props
    const formattedData = details.map(each => ({
      vaccineDate: each.vaccine_date,
      dose1: each.dose_1,
      dose2: each.dose_2,
    }))

    return (
      <div className="container">
        <h1 className="reponsive-title">Vaccination Coverage</h1>
        <ResponsiveContainer
          width={1000}
          height={500}
          className="reponsive-container"
        >
          <BarChart
            data={formattedData}
            margin={{
              top: 5,
            }}
          >
            <XAxis
              dataKey="vaccineDate"
              tick={{
                stroke: 'gray',
                strokeWidth: 1,
              }}
            />
            <YAxis
              tickFormatter={this.DataFormatter}
              tick={{
                stroke: 'gray',
                strokeWidth: 0,
              }}
            />
            <Legend
              wrapperStyle={{
                padding: 30,
              }}
            />
            <Bar dataKey="dose1" name="Dose 1" fill="#5a8dee" barSize="15%" />
            <Bar dataKey="dose2" name="Dose 2" fill="#f54394" barSize="15%" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    )
  }
}

export default VaccinationCoverage
