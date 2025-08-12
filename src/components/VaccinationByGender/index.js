import {Component} from 'react'
import {PieChart, Pie, Legend, Cell, ResponsiveContainer} from 'recharts'

import './index.css'

class VaccinationByGender extends Component {
  DataFormatter = number => {
    if (number > 1000) {
      return `${(number / 1000).toString()}k`
    }
    return number.toString()
  }

  render() {
    const {details} = this.props

    return (
      <div className="container">
        <h1 className="reponsive-title">Vaccination by gender</h1>
        <ResponsiveContainer
          width={1000}
          height={400}
          className="responsive-container"
        >
          <PieChart>
            <Pie
              cx="50%"
              cy="50%"
              data={details}
              startAngle={180}
              endAngle={0}
              innerRadius="40%"
              dataKey="count"
            >
              <Cell name="Male" fill="#f54394" />
              <Cell name="Female" fill=" #5a8dee" />
              <Cell name="Others" fill="#2cc6c6" />
            </Pie>
            <Legend
              iconType="circle"
              layout="horizontal"
              align="center"
              verticalAlign="bottom"
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    )
  }
}

export default VaccinationByGender
