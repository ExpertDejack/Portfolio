import { NavLink } from "react-router";

const Nav = () => {
  return (
    <div>
       
        <nav className="nav">
        <img className='logo' src='../LOGO_BG.png'></img>

        <div className='topsearch'>
<img className='search' src='search.png'></img>
<input type='text' placeholder='Search' /> 
</div> 
           <a className="button" href="/" aria-current="page" >Home</a>
           <NavLink className="nav-link active" to="/About">About</NavLink>
           <NavLink className="nav-link active" to="/ProjectsPage">Project</NavLink>
           <NavLink className="nav-link active" to="/Community">Community</NavLink>
           <NavLink className="nav-link active" to="/Contact">Contact</NavLink>
           
        </nav>
         
         </div>
  )
}
export default Nav;