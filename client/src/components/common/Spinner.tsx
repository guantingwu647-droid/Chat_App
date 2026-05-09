import React from 'react';

interface SpinnerProps {
    size?: 'sm' | 'md' | 'lg';
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'md' }) => {
    const sizeClasses = {
        sm: 'w-4 h-4 border-2',
        md: 'w-6 h-6 border-4',
        lg: 'w-8 h-8 border-4',
    };

    return (
        <div
            className={`animate-spin rounded-full border-gray-300 border-t-blue-600 ${sizeClasses[size]}`}
            role="status"
            aria-label="Loading"
            data-testid="spinner"
        >
            <span className="sr-only">Loading...</span>
        </div>
    );
};

export default Spinner;
