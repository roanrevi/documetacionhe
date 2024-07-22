import Swal from 'sweetalert2';

:::tip Información

En el caso de **VIH** y **TBC**, se requiere información adicional para identificar si el paciente está inscrito en el programa respectivo. Si la respuesta es afirmativa, solo es necesario llenar la casilla de "Especifique". Si no está en el programa, habrá una opción para informar si desea remitir al paciente al programa adecuado.

:::
:::danger Take care

This action is dangerous

:::
:::caution

In development, you can only use one locale at a time.

:::
:::info

In development, you can only use one locale at a time.

:::
:::note

In development, you can only use one locale at a time.

:::


export const Highlight = ({children, color}) => (
    
  <span
    style={{
      backgroundColor: color,
      borderRadius: '20px',
      color: '#fff',
      padding: '10px',
      cursor: 'pointer',
    }}
    onClick={() => {

        
      alert(`You clicked the color ${color} with label ${children}`);
    }}>
    {children}
  </span>
);

This is <Highlight color="#25c2a0">Docusaurus green</Highlight> !

This is <Highlight color="#1877F2">Facebook blue</Highlight> !
![Gestion](/img/Asistencial/Prueba.gif)