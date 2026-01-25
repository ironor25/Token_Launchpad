import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react'
import './App.css'
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui'
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base'
import { useMemo } from 'react'
import { clusterApiUrl } from '@solana/web3.js'
import { Token2022Launchpad } from './components/Token2022Launchpad'
import '@solana/wallet-adapter-react-ui/styles.css'
import { ConnectWallet } from './components/ConnectWallet'

//these libraries (solana/web3.js dont run in browser , they work in node enviro. well and 
//same as solana/spl-token , so to work we need buffer in browser for that we need vite-plugin-node-polyfills for that.)
function App() {
  const network = WalletAdapterNetwork.Devnet
  const endpoint = useMemo(()=>clusterApiUrl(network),[network])

  return (
    <ConnectionProvider endpoint= {endpoint}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <div className='h-screen w-screen p-2'>
            <div className='p-2 mt-4 rounded-2xl bg-pink-100/50 h-[93%]'>
              <ConnectWallet/>
              <Token2022Launchpad/>
            </div>
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  )
}

export default App
