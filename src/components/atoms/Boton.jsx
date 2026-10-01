// Botón reutilizable con las clases y acciones indicadas desde el componente que lo utiliza
function Boton({ children, type = 'button', ...props }) {
    const bloqueado = props.disabled || props['aria-disabled'] === true || props['aria-disabled'] === 'true'
    return <button type={type} {...props} disabled={bloqueado}>{children}</button>
}

export default Boton
