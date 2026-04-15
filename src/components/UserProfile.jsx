const UserProfile=({username,age,isAdmin=false})=>{
    return(

        <div className="user-profile" style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>

        <h2>User Profile</h2>
            <p><strong>Username : </strong> {username} </p>
            <p><strong>age : </strong> {age} </p>
            <p>
                <strong>UserRole : </strong> {isAdmin?'Administrator':'StandardUser'}
            </p>
        </div>

    );
};

export default UserProfile;