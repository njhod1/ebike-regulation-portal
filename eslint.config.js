import nextVitals from 'eslint-config-next/core-web-vitals'

// Next 16 ships a native flat config. The rules relaxed below were not part of the
// Next 15 lint setup and flag harmless patterns in existing code.
const config = [
  ...nextVitals,
  {
    rules: {
      'react/no-unescaped-entities': 'off',
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/immutability': 'warn',
    },
  },
]

export default config
