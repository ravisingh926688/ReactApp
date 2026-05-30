import React from 'react'

const Footer = () => {
  let footerStyle={
    position: "relative", bottom: "0", width: "100%", marginTop: "50px"
  }
  return (
    <footer className='bg-dark text-light text-center py-3' style={footerStyle}>
      <p>Copyright &copy; MyTodosList.com</p>
    </footer>
  )
}

export default Footer
