const About = () => {
  return (
    <header className='about'>
      <h1 className='heading'>Biography</h1>

      <div className='biography'>
      <img className='profile' src='../pic.png' alt='Jackson image'></img>
      <p className='bio'>I am a multidisciplinary technologist whose background bridges:  
      <b> software engineering  |  security   |  data   |  design.</b> 
          Instead of staying in a single lane, 
         I focus on the full lifecycle of digital products; <i>
        from designing intuitive interfaces and building web and mobile applications, 
        to securing those systems and analyzing the data they generate.
        </i>
        </p>
        </div>

      <div className='education'>
      <p className='info'>
        EDUCATION BACKGROUND:
      </p>
        <table className='table'>
          <tr  className='header'>
            <th>Qualification </th>
            <th>Institution </th>
            <th>Year  </th>
          </tr>
          <tr>
            <td>1. Bachelors degree in IT  </td>
            <td>Kirinyaga University  </td>
            <td>2030</td>
          </tr>
          <tr>
            <td>2. Data Analysis </td>
            <td>KESAP Reaserch Center </td>
            <td>2026</td>
          </tr>

          <tr>
            <td>3. Graphic Design</td>
            <td>Ubuntu College</td>
            <td>2024</td>
          </tr>

        </table>
     </div>
    </header>
  )
}

export default About;