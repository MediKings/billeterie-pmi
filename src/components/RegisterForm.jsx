import { Link } from "react-router-dom"

const RegisterForm = () => {
  return (
    <div className="border border-[#30D5C0] mx-2 md:mx-24 my-14 rounded-lg">
      <div className="border border-[#30D5C0] my-24 mx-3 rounded-lg">
          <div className='bg-white px-6 md:px-10 py-18 rounded-lg'>
              <p className="text-center mb-5">
                <span className="py-4 px-5 bg-[#ce7a0c] rounded-md text-white">O</span>
              </p>
              <h3 className='text-[#ce7a0c] text-center' style={{fontSize: '2rem'}}><b>Créer un compte</b></h3>
              <p className="text-center">Réjoignez notre communauté</p>
              <form className="border border-gray-500 rounded-md p-6 my-6 md:w-75 mx-auto">
                <div className="grid grid-cols-1 gap-2 mb-7">
                  <label htmlFor="firstname">Prénom</label>
                  <input type="text" name="firstname" id="firstname" className="border border-gray-500 p-2 rounded-md" required />
                </div>
                <div className="grid grid-cols-1 gap-2 mb-7">
                  <label htmlFor="lastname">Nom</label>
                  <input type="text" name="lastname" id="lastname" className="border border-gray-500 p-2 rounded-md" required />
                </div>
                <div className="grid grid-cols-1 gap-2 mb-7">
                  <label htmlFor="username">Nom d'utilisateur</label>
                  <input type="text" name="username" id="username" className="border border-gray-500 p-2 rounded-md" required />
                </div>
                <div className="grid grid-cols-1 gap-2 mb-7">
                  <label htmlFor="email">Email</label>
                  <input type="email" name="email" id="email" className="border border-gray-500 p-2 rounded-md" required />
                </div>
                <div className="grid grid-cols-1 gap-2 mb-7">
                  <label htmlFor="password">Mot de passe</label>
                  <input type="password" name="password" id="password" className="border border-gray-500 p-2 rounded-md" required />
                </div>
                <div className="grid grid-cols-1 gap-2 mb-7">
                  <label htmlFor="confirmPassword">Confirmation mot de passe</label>
                  <input type="password" name="confirmPassword" id="confirmPassword" className="border border-gray-500 p-2 rounded-md" required />
                </div>
                <div className="text-center mb-18">
                  <button type="submit" className="bg-[#30D5C8] w-full text-white cursor-pointer p-3 rounded-md">Créer un compte</button>
                </div>
                
                <div className="text-center">
                  <small>Déjà un compte ?</small>&nbsp;
                  <Link to={'/signin'}><small className="text-blue-700"><b>Se connecter</b></small></Link>
                </div>
              </form>
              <div className="text-center mt-10">
                <Link to={'/'} className="border border-[#ce7a0c] text-[#ce7a0c] rounded-md p-3">Retourner à l'accueil</Link>
              </div>
          </div>
      </div>
    </div>
  )
}

export default RegisterForm
