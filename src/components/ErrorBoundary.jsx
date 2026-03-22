import { Component } from 'react';
import styles from './ErrorBoundary.module.css';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.container}>
          <h2 className={styles.title}>문제가 발생했습니다</h2>
          <p className={styles.message}>페이지를 새로고침 해주세요.</p>
          <button className={styles.button} onClick={this.handleReload}>
            새로고침
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
