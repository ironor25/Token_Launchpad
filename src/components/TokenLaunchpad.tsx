import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { createInitializeMint2Instruction, getMinimumBalanceForRentExemptMint, MINT_SIZE, TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { Keypair, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";




export function TokenLaunchpad() {
     const wallet  = useWallet();
    const {connection} = useConnection();
    
    async function createToken(
     decimals = 6,
     freezeAuthority:PublicKey|null = null
     ) {
     if(!wallet.publicKey) return
     
     const lamports = await getMinimumBalanceForRentExemptMint(connection);
     const keypair = Keypair.generate()
     const transaction =  new Transaction().add(
          SystemProgram.createAccount({
               fromPubkey: wallet.publicKey,
               newAccountPubkey: keypair.publicKey,
               space: MINT_SIZE,
               lamports,
               programId :TOKEN_PROGRAM_ID,
          }),
          createInitializeMint2Instruction(keypair.publicKey, decimals, wallet.publicKey, freezeAuthority,TOKEN_PROGRAM_ID),
     );
     const recentBlockHash = await connection.getLatestBlockhash();
     transaction.recentBlockhash = recentBlockHash.blockhash;
     transaction.feePayer = wallet.publicKey
     transaction.partialSign(keypair)
     let response  = await wallet.sendTransaction(transaction,connection)
     console.log(response)
     // return keypair.publicKey 

    }
    
    

    return(
    <div className="flex justify-center items-center h-full">
        
        <div className="flex flex-col justify-center items-center border-2 border-pink-400 w-1/2 h-1/2 p-2 mt-2 rounded-xl">
           <div className="flex w-full p-2">
                <div className="h-1/3 w-1/2" > 
                <input placeholder="Name of the token" className= "border-2 border-pink-400 rounded-xl p-2 w-xs"></input>
                </div>
                <div className="h-1/3 w-1/2" >
                <input placeholder="Short Name" className= "border-2 border-pink-400 rounded-xl p-2 w-xs"></input>
                </div>
           </div>
           <div className="flex w-full p-2">
                <div className="h-1/3 w-1/2">
                <input placeholder="Decimals" className= "border-2 border-pink-400 rounded-xl p-2 w-xs"></input>
                </div>
                <div className="h-1/3 w-1/2">
                <input placeholder="Supply" className= "border-2 border-pink-400 rounded-xl p-2 w-xs"></input>
                </div>
           </div>
           <div className="flex w-full p-2">  
                <div className="h-1/3 w-1/2">
                <input  type="file" className= "border-2 border-pink-400 rounded-xl p-2 w-xs"></input>
                </div>
                <div className="h-1/3 w-1/2">
                <input placeholder="Token Description" className= "border-2 border-pink-400 rounded-xl p-2 w-xs"></input>
                </div>
           </div>

           <div>
            <button className= "border-2 border-pink-400 p-2 rounded-xl w-3xs mt-5" onClick={()=> createToken()}>Create</button>
           </div>
        </div>   

    </div>
    )
}