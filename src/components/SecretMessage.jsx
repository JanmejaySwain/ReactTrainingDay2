import { useState } from "react";

const SecretMessage = () => {

    const [showSecret, setShowSecret] = useState(false);

    const handelCheckBoxChange = (event) => {
        setShowSecret(event.target.checked)
    }
    return (

        <div>

            <h1>Secret Message Exercise</h1>
            <label>
                <input type="checkbox" onChange={handelCheckBoxChange} />
                Reveal Secret Message

            </label>
            {showSecret && (
                <div>

                    <h4 style={{ color: '#8e44ad', margin: 0 }}>
                         The secret code is: 12345
                    </h4>
                    <p>This message is only visible because the you agreed with our terms and condition and click to view message</p>

                </div>
            )}

            {!showSecret && <p>Check the box to see the secret...</p>}
        </div>
    );

};

export default SecretMessage;