import {Component} from 'react'

import './index.css'

class Speedometer extends Component {
  state = {speedCount: 0}

  onAccelerate = () => {
    const {speedCount} = this.state
    if (speedCount < 200) {
      this.setState(prevState => ({speedCount: prevState.speedCount + 10}))
      console.log(`Accelerate button clicked`)
    }
  }

  onBreak = () => {
    const {speedCount} = this.state
    if (speedCount > 0) {
      this.setState(prevState => ({speedCount: prevState.speedCount - 10}))
      console.log(`Break pressed`)
    }
  }

  render() {
    const {speedCount} = this.state
    return (
      <div className="speedometer-container">
        <div>
          <h1 className="speedometer-heading">Speedometer</h1>
          <img
            src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png"
            alt="speedometer"
            className="size"
          />
          <h1 className="speed-show-heading">{`Speed is ${speedCount}mph`}</h1>
          <p className="speed-desc">Min limit is 0mph, Max limit is 200mph</p>
          <button className="accelerate-btn" onClick={this.onAccelerate}>
            Accelerate
          </button>
          <button className="apply-break-btn" onClick={this.onBreak}>
            Apply Brake
          </button>
        </div>
      </div>
    )
  }
}

export default Speedometer
