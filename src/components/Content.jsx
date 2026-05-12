import { useTheme } from '../hook/useTheme.js'

const Content = () => {
    const { themeColors } = useTheme()

    const style = {
        backgroundColor: themeColors.backgroundColor
    }

    const underlineStyle = {
        borderBottom: `2px solid ${themeColors.accentColor}`,
        color: themeColors.textColor
    }

    return (
        <div style={style}>
            <h2 style={underlineStyle}>Här ändras färgen</h2>
        </div>
    )
}

export default Content
