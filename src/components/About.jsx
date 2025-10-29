import { Link } from 'react-router-dom'
import './About.css'

const About = () => {
  return (
    <div className="About border border-[#30D5C0] mx-2 md:mx-24 my-14 rounded-lg">
      <div className="border border-[#30D5C0] my-24 mx-3 rounded-lg">
          <div className='flex justify-between items-center bg-white px-6 md:px-10 py-18 rounded-lg'>
              <div className='mb-72 md:mb-auto'>
                <h3 className='text-[#ce7a0c]' style={{fontSize: '2rem'}}><b>Billeterie <br /> Moderne</b></h3>
                <p>Reservez vos billets en ligne facilement et rapidement</p>
                <p>Système de paiement sécurisé avec tarif préférentiel <br /> pour les membres</p>
                <div className='flex gap-4 my-5'>
                  <Link to={'/signin'}><span className='bg-[#30C5D8] px-5 py-2 text-white rounded-lg cursor-pointer'>Se connecter</span></Link>
                  <Link to={'/signup'}><span className='border border-[#ce7a0c] px-5 py-2 text-[#ce7a0c] rounded-lg cursor-pointer'>S'inscrire</span></Link>
                </div>
              </div>
              <div className='Cards flex gap-5 relative mt-78 md:mt-auto'>
                  <div className="card card3">
                    <div className="card-top flex justify-between text-center p-3">
                      <span>VIP</span>
                      <span>30$</span>
                    </div>
                    <div className="card-body text-center p-2">
                      <span>MEMBRE</span>
                    </div>
                  </div>
                  <div className="card card2">
                    <div className="card-top flex justify-between text-center p-3">
                      <span>Pro</span>
                      <span>15$</span>
                    </div>
                    <div className="card-body text-center p-2">
                      <span>MEMBRE</span>
                    </div>
                  </div>
                  <div className="card card1">
                    <div className="card-top flex justify-between text-center p-3">
                      <span>Etudiant</span>
                      <span>5$</span>
                    </div>
                    <div className="card-body text-center p-2">
                      <span>MEMBRE</span>
                    </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  )
}

export default About
