import { useEffect, useState } from "react";
import web3 from "./lib/web3";
import Media from "./lib/Media";

const App = () => {

    const [account, setAccount] = useState("");
    const [media, setMedia] = useState([]);

    const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

    const abi = 
        [
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "id",
          "type": "uint256"
        }
      ],
      "name": "delete_pic",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "get_pics",
      "outputs": [
        {
          "components": [
            {
              "internalType": "uint256",
              "name": "id",
              "type": "uint256"
            },
            {
              "internalType": "address",
              "name": "creator",
              "type": "address"
            },
            {
              "internalType": "string",
              "name": "cid",
              "type": "string"
            },
            {
              "internalType": "string",
              "name": "name",
              "type": "string"
            },
            {
              "internalType": "uint256",
              "name": "timestamp",
              "type": "uint256"
            },
            {
              "internalType": "bool",
              "name": "IsDelete",
              "type": "bool"
            }
          ],
          "internalType": "struct MediaStore.Media[]",
          "name": "",
          "type": "tuple[]"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "cid",
          "type": "string"
        },
        {
          "internalType": "string",
          "name": "name",
          "type": "string"
        }
      ],
      "name": "new_pic",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    }
  ];

    const contract = new web3.eth.Contract(
        abi,
        contractAddress
    );

    const loadMedia = async () => {

        try {

            const result = await contract.methods
                .get_pics()
                .call();

            const activeMedia = result.filter(
                item => !item.IsDelete
            );

            setMedia(activeMedia);

        } catch (error) {

            console.error(
                "Get media error:",
                error
            );

        }
    };


    const deleteMedia = async (id) => {

        try {

            await contract.methods
                .delete_pic(id)
                .send({
                    from: account
                });

            await loadMedia();

        } catch (error) {

            console.error(
                "Delete media error:",
                error
            );

        }
    };


    useEffect(() => {

        const loadAccounts = async () => {

            const accounts =
                await web3.eth.getAccounts();

            if (accounts.length > 0) {

                setAccount(accounts[0]);

            }
        };

        loadAccounts();


        const handleChangedAccount = (accounts) => {

            if (accounts.length > 0) {

                setAccount(accounts[0]);

            } else {

                setAccount("");

            }
        };


        window.ethereum.on(
            "accountsChanged",
            handleChangedAccount
        );


        return () => {

            window.ethereum.removeListener(
                "accountsChanged",
                handleChangedAccount
            );

        };

    }, []);


    useEffect(() => {

        if (account) {

            loadMedia();

        }

    }, [account]);


    return (
        <div>

            <h1>
                Account:
                <br />
                {account}
            </h1>


            <div className="media-container">

                {media.length === 0 ? (

                    <p>
                        No media
                    </p>

                ) : (

                    media.map((item) => (

                        <Media
                            key={item.id}
                            media={item}
                            id={item.id}
                            account={account}
                            onDelete={deleteMedia}
                        />

                    ))

                )}

            </div>

        </div>
    );
};

export default App;