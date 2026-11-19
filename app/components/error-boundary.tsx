'use client'

import { Component, ErrorInfo, ReactNode } from 'react'
import { actionButtonStyles } from './ui'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  }

  public static getDerivedStateFromError(_error: Error): State {
    return { hasError: true }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo)
  }

  private resetErrorBoundary = () => {
    this.setState({ hasError: false })
  }

  public render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <section className="py-24" role="alert">
            <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 mb-2">
              Something went wrong
            </h1>
            <p
              className="text-sm text-neutral-600 dark:text-neutral-400 mb-6"
              id="error-description"
            >
              An unexpected error occurred. Please try again.
            </p>
            <button
              type="button"
              onClick={this.resetErrorBoundary}
              className={actionButtonStyles.primary}
              aria-label="Reset error and try again"
              aria-describedby="error-description"
            >
              Try again
            </button>
          </section>
        )
      )
    }

    return this.props.children
  }
}
