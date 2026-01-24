import { useWallet } from "@solana/wallet-adapter-react";
import { WalletDisconnectButton, WalletMultiButton } from "@solana/wallet-adapter-react-ui";


export function ConnectWallet(){

    const wallet  = useWallet();

    return(
        
        <div className="w-full flex justify-end">
            {
            !wallet.publicKey ?
             (
             
             <WalletMultiButton></WalletMultiButton>
            )
             :
             (
             <div>
                <WalletDisconnectButton></WalletDisconnectButton>
             </div>
             
             )
           }
        </div>
    )
}