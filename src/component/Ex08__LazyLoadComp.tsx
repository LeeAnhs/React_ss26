import React, { Suspense, lazy } from 'react';

const LazyComp = lazy(() => import('./LazyComponent'));

const LoadingSpinner: React.FC = () => (
	<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 200 }}>
		<div style={{
			width: 120,
			height: 120,
			background: '#aaa',
			borderRadius: 12,
			display: 'flex',
			justifyContent: 'center',
			alignItems: 'center',
			position: 'relative',
		}}>
			<svg style={{ width: 70, height: 70 }} viewBox="0 0 50 50">
				<circle
					cx="25"
					cy="25"
					r="20"
					fill="none"
					stroke="#fff"
					strokeWidth="5"
					strokeDasharray="90"
					strokeDashoffset="30"
				>
					<animateTransform
						attributeName="transform"
						type="rotate"
						from="0 25 25"
						to="360 25 25"
						dur="1s"
						repeatCount="indefinite"
					/>
				</circle>
			</svg>
		</div>
	</div>
);

const LazyLoadComp: React.FC = () => {
	return (
		<div>
			<Suspense fallback={<LoadingSpinner />}>
				<LazyComp />
			</Suspense>
		</div>
	);
};

export default LazyLoadComp;
