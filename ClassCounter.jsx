import React from 'react';

class ClassCounter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => this.setState((s) => ({ count: s.count + 1 }));
  decrement = () => this.setState((s) => ({ count: s.count - 1 }));
  reset = () => this.setState({ count: 0 });

  render() {
    return (
      <div className="card">
        <h2>Class Component Counter</h2>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>+1</button>{' '}
        <button onClick={this.decrement}>-1</button>{' '}
        <button onClick={this.reset}>Reset</button>
      </div>
    );
  }
}

export default ClassCounter;
