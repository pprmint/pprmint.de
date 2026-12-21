"use client";
import { useTheme } from "next-themes";
import * as m from "motion/react-m";
import { stagger, Variants } from "motion/react";
import dynamic from "next/dynamic";

function Logo({ className }: { className?: string }) {
	const { resolvedTheme } = useTheme();

	const text: Variants = {
		hidden: {
			x: 100,
		},
		visible: {
			x: 0,
			transition: {
				x: {
					duration: 1,
					delay: 1,
					type: "spring",
					bounce: 0,
				},
				delayChildren: stagger(0.05, { startDelay: 1 }),
			},
		},
	};

	const letter: Variants = {
		hidden: { opacity: 0 },
		visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
	};

	// Delays to be chained together.
	const circle = 0.5;
	const stem = 0.15;
	const leafA = 0.2;
	const leafB = 0.4;
	const outerTotal = circle * 2 + stem;

	const leaf = (delay: number, duration: number, ease: "linear" | "easeOut") => ({
		initial: { pathLength: 0, opacity: 0 },
		animate: { pathLength: 1, opacity: 1 },
		transition: {
			pathLength: { delay, duration, ease },
			opacity: { delay, duration: 0.01 },
		},
	});

	// If only Lottie wasn't such a turd of a dependency, then I wouldn't need to animate SVGs.
	return (
		<m.svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 494 163"
			className={className}
			initial={{ scale: 3, rotate: -180 }}
			animate={{
				scale: 1,
				rotate: 0,
				transition: {
					duration: 1,
					ease: [0.3, 0, 0, 1],
				},
			}}
		>
			<m.g id="logo.text" fill="currentColor" variants={text} initial="hidden" animate="visible">
				<m.path
					variants={letter}
					d="M.319-.512q-.12 0-.175.089V-.5H.058v.7h.086v-.277q.055.089.175.089c.149 0 .25-.106.25-.262S.468-.512.319-.512m-.007.076c.102 0 .171.075.171.186s-.069.186-.171.186S.141-.139.141-.25.21-.436.312-.436"
					transform="matrix(119 0 0 119 -6.366 111.165)"
				/>
				<m.path
					variants={letter}
					d="M.319-.512q-.12 0-.175.089V-.5H.058v.7h.086v-.277q.055.089.175.089c.149 0 .25-.106.25-.262S.468-.512.319-.512m-.007.076c.102 0 .171.075.171.186s-.069.186-.171.186S.141-.139.141-.25.21-.436.312-.436"
					transform="matrix(119 0 0 119 65.69 111.165)"
				/>
				<m.path
					variants={letter}
					d="M.058 0h.085v-.249c0-.113.05-.176.146-.176h.053V-.5H.289a.17.17 0 0 0-.146.073V-.5H.058z"
					transform="matrix(119 0 0 119 137.746 111.165)"
				/>
				<m.path
					variants={letter}
					d="M.058 0h.086v-.269c0-.095.065-.167.15-.167.072 0 .116.053.116.142V0h.087v-.269c0-.095.064-.167.149-.167.073 0 .117.053.117.142V0h.086v-.312c0-.125-.078-.2-.19-.2a.21.21 0 0 0-.184.098C.444-.477.384-.512.307-.512a.19.19 0 0 0-.163.08V-.5H.058z"
					transform="matrix(119 0 0 119 182.5 111.165)"
				/>
				<m.path
					variants={letter}
					d="M.058 0h.086v-.5H.058zm.043-.596Q.154-.597.156-.65.154-.702.101-.704c-.034 0-.055.02-.055.054s.021.054.055.054"
					transform="matrix(119 0 0 119 289.812 111.165)"
				/>
				<m.path
					variants={letter}
					d="M.058 0h.086v-.264c0-.098.069-.172.161-.172.082 0 .132.055.132.147V0h.086v-.307C.523-.435.44-.512.32-.512a.22.22 0 0 0-.176.083V-.5H.058z"
					transform="matrix(119 0 0 119 313.791 111.165)"
				/>
				<m.path
					variants={letter}
					d="M.229 0h.106v-.076H.23q-.083 0-.084-.09v-.258H.33V-.5H.146v-.15H.06v.48Q.058.001.229 0"
					transform="matrix(119 0 0 119 382.405 111.165)"
				/>
			</m.g>
			<m.g
				id="logo.container"
				initial={{ transform: "translate(-216px)" }}
				animate={{
					transform: "translate(0)",
					transition: {
						ease: [0.35, 0, 0.1, 1],
						duration: 1.3,
						delay: 0.6,
					},
				}}
			>
				<m.path
					id="logo.circle"
					d="M463.234 156.5C421.84 156.5 388.234 122.894 388.234 81.5S421.84 6.5 463.234 6.5s75 33.606 75 75-33.606 75-75 75"
					fill="none"
					stroke="currentColor"
					strokeWidth={9.38}
					initial={{ pathLength: 0, pathOffset: 0 }}
					animate={{ pathLength: [0, 1, 0], pathOffset: [0, 0, 1] }}
					transition={{ duration: circle * 2, times: [0, 0.5, 1], ease: "linear" }}
				/>

				<mask id="logo.stem">
					<m.path
						d="M463.234 156.5c-17.247 0-31.25-14.003-31.25-31.25 0-7.03 2.326-13.52 6.25-18.744"
						fill="none"
						stroke="#fff"
						strokeWidth={9.38}
						initial={{ pathLength: 0, pathOffset: 0 }}
						animate={{ pathLength: [0, 0, 1, 1, 0], pathOffset: [0, 0, 0, 0, 1] }}
						transition={{
							duration: outerTotal,
							times: [0, circle / outerTotal, (circle + stem) / outerTotal, (circle * 2) / outerTotal, 1],
							ease: "linear",
						}}
					/>
				</mask>
				<g mask="url(#logo.stem)">
					<use
						href={resolvedTheme === "light" ? "#logo.stem.black" : "#logo.stem.white"}
						width="44"
						height="63"
						x="422.172"
						y="100"
					/>
				</g>
				<m.path
					d="M 433.548 106.5 L 451.484 106.5 C 471.767 106.5 488.234 90.033 488.234 69.75 L 488.234 61.189"
					fill="none"
					stroke="url(#logo.leaf.a)"
					strokeWidth={9.38}
					strokeLinecap="butt"
					{...leaf(circle + stem, leafA, "linear")}
				/>
				<m.path
					d="M488.234,56.5l-13.25,0c-20.283,0 -36.75,16.467 -36.75,36.75l-0,13.25"
					fill="none"
					stroke="url(#logo.leaf.b)"
					strokeWidth={9.38}
					strokeLinecap="square"
					{...leaf(circle + stem + leafA, leafB, "easeOut")}
				/>
			</m.g>
			<defs>
				<linearGradient
					id="logo.leaf.a"
					x1="0"
					x2="1"
					y1="0"
					y2="0"
					gradientTransform="matrix(0 -41 41 0 479.64 101.375)"
					gradientUnits="userSpaceOnUse"
				>
					<stop offset="0" style={{ stopColor: "#17925f", stopOpacity: 1 }} />
					<stop offset="1" style={{ stopColor: "#1b6b47", stopOpacity: 1 }} />
				</linearGradient>
				<linearGradient
					id="logo.leaf.b"
					x1="0"
					x2="1"
					y1="0"
					y2="0"
					gradientTransform="matrix(0 -41 41 0 438.234 101.375)"
					gradientUnits="userSpaceOnUse"
				>
					<stop offset="0" style={{ stopColor: "#17925f", stopOpacity: 1 }} />
					<stop offset="1" style={{ stopColor: "#0b7", stopOpacity: 1 }} />
				</linearGradient>
				<image
					href="data:image/png;base64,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"
					id="logo.stem.white"
					width="44"
					height="63"
				/>
				<image
					href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACwAAAA/CAYAAACbxio0AAAACXBIWXMAAA7EAAAOxAGVKw4bAAAFWklEQVRoge2YzW7kNhCEi5LWzi4Q5JTsPS+Wd8ob5h4sgsDw30isHPjX3WxKmo0d20AIjEVRHPLrYrGpcfj6+2/EByrTWwNcW/4Hfu3yAYH5ofYcFkQCAfkT3prnsBhgvHvwDMwEWTjrvWh7J8UozFSR9+8MXAAXWKH2OwRfGGMFCfAAZQBvD648TNDA00Dn+hTeDLxZAlDWoIANFpqiPv234AKYLZ2ZTdjDowHHAo0G/7rAUYCKjQdA2SEHVOCD9DQzcIF/RXBtiQLtBSCgEQgKpUMUCkvoVwBPwCjQxYsWGsKn0hLIqqPaI4SQXqlCAKZJw78McNSgBW4YBDWwCiCAE5LKISBMbBtznl4EPCsMs8sl7CgIo3y5xpY1KLJI2GIDL/DfDyyhRCkernUY1cV3ZOYo9yJfs9TniCDB5+teyRcWhQE0BYFgQWsQQQRo4cW9TX+lPmX4aQLmgDBPwDIDyznwZglTqECFaqDTLKBrUAJa1uVhMwVwnoB5RZhn4NMM3MxHwNE0Od6yKqtn+Uh3h9DqB6k+IA6cKame1Q63M/D5pp9ri57CL/iTyewJNbIbVMs0YZ6A208Iv/yYvvvnHXDZBpY4xTzoxFEX6jaKe7JdYwQ3gs8rcP+M+Mc3hB8WhF9/RvhygwXbcIZ9cO/HK53nzH8kaIYjCUTx2SJw2YDnFXy4gH/dg9/ugNsF+PwJ+OmL5+EBqAWkqIxAc51SwVKvoBHYCGwbcIngZQUeV/D+Gbh7AtYIhg34+xEIwbGEXcbO4jR9pXoZziipYKO4bgU2guuW1d3Axwvw8Aw8ry2wpxV4uHjAFshTESkz2GUubUpNoWi1QAQiwQK8JnVx2ZJ3n9ZU32L7zmUDn1YJbDbFCMxVdqBm3UgSlmBsymKLwJphL1nldUtthY2577phKQPTAnPvXsAcLn9Tl1lZbFnltQGzgibY2lcGvcZ8NB/4cqjmIWxW1MsGwg4sKq8iiMpFpDepFGTKEsYGLmCn6o4FFCiqZ3VWSGAVtgQh+0qsSIRILIgO4HDpRwpnsFynvJcAmwCOHqwItIhb503Wanl4qOxAZUdhDSo3WoFs9bTxYrOIyB7NCkpjgGybzoW0HrX3+UqjsM0K1g4tS/SwSl27t1heL0eQHiB2QG1mUN6lTmnOsy6H15VvbS0Peyq6BwFSCoy6zVVWqRzB6mOis0AJUooFAYuicLfk4+UnLJyB9kApYC2o7EthB/eVAGBV2KppNpf/fuBAy6UtYKSGtcG4GxhOSY1C4StA5cBGpU61buMZUKmuJXVUXqoXBdjhG5dSFRpUKNidcF72UOMbS3bwNa1dCzqwxeg49rKIbFOggsGBXurgFnQP3GYIoy7JXnHaT4OkPNYcTlkWupAeqPPM2XQKNmLct3wKpGDegxZ5eE9dR9XRxommvzwQ1OFQpuEOoHiQ5xNH80DV0SExhAVcJTtlqeeQbTtlfHB4FjDLXz1oN07nWSGWzQhwrvvA16jat1XYg42l2rKS+ufXMWzNEjryEeRZWAxAvecN/mxZ1CaTL/NnYY/U7JZeqKuUdSxpHiEdHA6U+mIPpmBH6WrYJiAs1Amll36CMsAJWBfMBKvgqOfo7ncKFbBVuQx2AhYOqISs6apNSnN/jjh161/g1aRnlEXXt8uzJTAZyHeWpc+PNMAHsK7vJZRWv/3z21uJM8AVzFPXwsJ8nO914wk4EYMLeYJ5sOlGsJ7STrsk6PpYBAu9Tz39O1jPIhauAXR2OCpOt+kq2C5x7s0w8PWh4nvjOy8/LmwZYKjqQF1p6z11z3qZFAp7sFWlPTAnkNNLT7e6V/4Bl/apWs1BX1gAAAAASUVORK5CYII="
					id="logo.stem.black"
					width="44"
					height="63"
				/>
			</defs>
		</m.svg>
	);
}

export default dynamic(() => Promise.resolve(Logo), {
	ssr: false,
});
