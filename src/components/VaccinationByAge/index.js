import {Component} from 'react'
import {PieChart, Pie, Legend, Cell, ResponsiveContainer} from 'recharts'

import './index.css'

class VaccinationByAge extends Component {
  render() {
    const {details} = this.props

    return (
      <div className="container">
        <h1 className="reponsive-title">Vaccination by Age</h1>
        <ResponsiveContainer
          className="responsive-container"
          width={1000}
          height={400}
        >
          <PieChart>
            <Pie
              cx="50%"
              cy="50%"
              data={details}
              startAngle={0}
              endAngle={360}
              innerRadius="0%"
              dataKey="count"
              nameKey="age"
            >
              <Cell name="18-44" fill="#2d87bb" />
              <Cell name="45-60" fill="#a3df9f " />
              <Cell name="Above 60" fill="#64c2a6" />
            </Pie>
            <Legend
              iconType="circle"
              layout="horizontal"
              align="center"
              verticalAlign="bottom"
              className="legend"
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    )
  }
}

export default VaccinationByAge
