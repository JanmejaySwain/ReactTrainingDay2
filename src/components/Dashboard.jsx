import UserProfile from "./UserProfile";

const Dashboard=()=>{

return(
    <>
    <UserProfile username={"Sritam"} age={28}/>

    <UserProfile username={"Rajesh"} age={24} isAdmin={true} />

    <UserProfile username={"Janmejay"} age={25} isAdmin={false} />
    </>
);
};

export default Dashboard;