import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react'
import './App.css'
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui'
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base'
import { useMemo } from 'react'
import { clusterApiUrl } from '@solana/web3.js'
import { TokenLaunchpad } from './components/TokenLaunchpad'

function App() {
  const network = WalletAdapterNetwork.Devnet
  const endpoint = useMemo(()=>clusterApiUrl(network),[network])

  return (
    <ConnectionProvider endpoint= {endpoint}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <div className='h-screen w-screen p-2'>
            <div className='p-2 rounded-2xl bg-pink-100/50 h-full'>
              <TokenLaunchpad/>
            </div>
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  )
}

export default App
