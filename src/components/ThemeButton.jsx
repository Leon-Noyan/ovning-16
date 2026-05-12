import { useTheme } from '../hook/useTheme.js'

const ThemeButton = () => {
    const { toggleTheme } = useTheme()

    return <button onClick={toggleTheme}> Ändra tema </button>
}

export default ThemeButton
