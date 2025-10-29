import { Link } from "react-router-dom"

const WhyUs = () => {
  return (
    <div className="border border-[#30D5C0] mx-2 md:mx-24 my-14 rounded-lg">
      <div className="border border-[#30D5C0] my-24 mx-3 rounded-lg">
          <h3 className='text-[#ce7a0c] text-center p-3' style={{fontSize: '1.7rem'}}>Pourquoi choisir notre système ?</h3>
          <p className="text-center">Une expérience de reservation moderne, sécurisé et intuitive</p>
          <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 p-8 mt-6'>
            <div className="flex flex-col items-center rounded-lg p-5 border border-[transparent] hover:border-[#555]" style={{boxShadow:'0px 0px 10px 1px #aaa'}}>
              <span className="bg-[#ce7a0c] px-4 py-3 text-white rounded-lg">O</span>
              <div className="card-body text-center p-2">
                <small><b>Membres & Non-membres</b></small> <br />
                <small>Tarifs préférentiels pour les membres avec identifiant valide. Economisez jusqu'à 50% sur vos billets.</small>
              </div>
            </div>
            <div className="flex flex-col items-center rounded-lg p-5 border border-[transparent] hover:border-[#555]" style={{boxShadow:'0px 0px 10px 1px #aaa'}}>
              <span className="bg-[#ce7a0c] px-4 py-3 text-white rounded-lg">O</span>
              <div className="card-body text-center p-2">
                <small><b>Paiement mobile</b></small> <br />
                <small>Paiement sécurisé via mobile money. Orange Money et Airtel Money. Transactions instantanées et sécurisées</small>
              </div>
            </div>
            <div className="flex flex-col items-center rounded-lg p-5 border border-[transparent] hover:border-[#555]" style={{boxShadow:'0px 0px 10px 1px #aaa'}}>
              <span className="bg-[#ce7a0c] px-4 py-3 text-white rounded-lg">O</span>
              <div className="card-body text-center p-2">
                <small><b>Sécurisé et Fiable</b></small> <br />
                <small>Chaque billet réçoit un code unique. Système de contrainte pour éviter les doublons. Gestion complète des paiements.</small>
              </div>
            </div>
          </div>
      </div>

      <div className="border border-[#30D5C0] my-24 mx-3 rounded-lg">
        <h3 className='text-[#ce7a0c] text-center p-2' style={{fontSize: '1.7rem'}}>Tarifs Transparents</h3>
        <p className="text-center">Des prix clairs et compétitifs pour tous les types de billets</p>
        <div className="rounded-lg border border-[#555] m-7" style={{boxShadow:'0px 0px 10px 1px #aaa', overflow: 'hidden'}}>
          <p className="bg-[#ce7a0c] px-4 py-3 text-center">$ Tableau des Tarifs</p>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">TYPE DE BILLET</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PRIX MEMBRE</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PRIX NON-MEMBRE</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">% ECONOMIE</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <b>Etudiant</b> <br />
                  <small className="text-[#555]">Accès étudiant avec justification</small>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$5</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$10</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">50%</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <b>Professionnel (PRO)</b> <br />
                  <small className="text-[#555]">Accès professionel standard</small>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$15</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$30</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">50%</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <b>VIP</b> <br />
                  <small className="text-[#555]">Accès privilégié avec avantages</small>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$30</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">$50</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">40%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="border border-[#30D5C0] my-24 mx-3 rounded-lg">
        <h3 className='text-[#ce7a0c] text-center p-3' style={{fontSize: '1.7rem'}}>Prêt à réserver vos billets ?</h3>
        <p className="text-center">Réjoignez des milliers d'utilisateurs qui font confiance à notre plateforme</p>
        <div className='flex justify-center gap-4 my-10'>
          <Link to={'/signin'}><span className='bg-[#ce7a0c] px-5 py-2 text-white rounded-lg cursor-pointer'>Se connecter</span></Link>
          <Link to={'/signup'}><span className='border border-[#ce7a0c] px-5 py-2 text-[#ce7a0c] hover:text-white hover:bg-[#ce7a0c] rounded-lg cursor-pointer'>Créer un compte</span></Link>
        </div>
      </div>
    </div>
  )
}

export default WhyUs
