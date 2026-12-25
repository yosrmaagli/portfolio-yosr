import { extendTheme } from '@chakra-ui/react'

const theme = extendTheme({
  config: { initialColorMode: 'system', useSystemColorMode: true },
  fonts: {
    heading: 'Manrope, "Segoe UI", sans-serif',
    body: 'Manrope, "Segoe UI", sans-serif',
  },
  styles: {
    global: {
      body: {
        bg: 'transparent',
      },
      '::selection': {
        bg: '#c9f65b',
        color: '#13170f',
      },
    },
  },
  colors: {
    brand: {
      50: '#EAF4FF',
      100: '#D6EAFF',
      200: '#ADD6FF',
      300: '#8CC8FF',
      400: '#5FAAFF',
      500: '#2F8CFF',
      600: '#1D74E8',
      700: '#145BB7',
      800: '#10458C',
      900: '#0A2F63',
    },
  },
  components: {
    Button: {
      baseStyle: {
        letterSpacing: 0,
      },
    },
    Heading: {
      baseStyle: {
        letterSpacing: 0,
      },
    },
  },
})

export default theme
