import { useTheme } from '../hook/useTheme.js'

const Navbar = () => {
    const { theme } = useTheme()

    return (
        <nav style={{ borderBottom: '1px solid gray', padding: '10px' }}>
            <h1>Titel</h1>
            <p>Tema: {theme}</p>
        </nav>
    )
}

export default Navbar
