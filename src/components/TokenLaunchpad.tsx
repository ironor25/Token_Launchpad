import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { WalletDisconnectButton, WalletMultiButton } from "@solana/wallet-adapter-react-ui";

export function TokenLaunchpad() {
    const {connection} = useConnection();
    const wallet  = useWallet();
    return(
        <div>
            {
            !wallet.publicKey ?
             (<WalletMultiButton></WalletMultiButton>)
             :
             (<WalletDisconnectButton></WalletDisconnectButton>)
           }
        </div>
    )
}