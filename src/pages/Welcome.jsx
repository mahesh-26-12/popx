import {useNavigate} from 'react-router-dom' ;
import MobileContainer from '../components/MobileContainer';

 function Welcome() {

    const navigate = useNavigate();
    

  return (
    <MobileContainer>

        <div className='welcome '>

            <h1>Welcome to Popx</h1>

            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dicta, autem.
            </p>

            
            <button className='primary-btn' 
            onClick={ () => navigate("/signup")}>
                Create Account
                
            </button>

            

            
                <button className='secondary-btn'
                onClick={() => navigate("/login")}>
                    Already Registered? Login
                </button>
            

        </div>

    </MobileContainer>


  );

}
export default Welcome;

