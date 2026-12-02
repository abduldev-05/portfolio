'use client';

import { Component, ReactNode } from 'react';

export default class ErrorBoundary extends Component<
  { children: ReactNode; name: string },
  { hasError: boolean; error: string }
> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="py-10 px-5 text-center border border-red-500/20 rounded-xl mx-5 my-4">
          <p className="text-red-400 font-mono text-xs">
            Section &quot;{this.props.name}&quot; crashed: {this.state.error}
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
