import React, { useEffect, useState } from "react";
import { Button, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { getUsersapi, removetheUserInfoapi } from "../services/allapi";

function Home() {
    const [allUserData, setallUserData] = useState([]);
    useEffect(() => {
        GetUsers();
    }, []);

    const GetUsers = async () => {
        try {
            const users = await getUsersapi();
            console.log(users);
            setallUserData(users.data);
        } catch (error) {
            console.log(error);
        }
    };

    const removeLead=async(id)=>{
       try {
        const removedUser=await removetheUserInfoapi(id)
        console.log(removedUser);
        if(removedUser.status==200){
            GetUsers()
        }
       } catch (error) {
        console.log(error);
        
       }
    }
    return (
        <>
            <Row className="">
                <Col lg={"4"} md={"12"} sm={"12"} className="bg-"></Col>

                <Col lg={"8"} md={"12"} sm={"12"} className="mt-5 pe-5">
                    <Link className="text-decoration-none fs-5 fw-bold rounded text-success" to={"/add/leads"}>
                        <Button className="btn-warning ">Add Leads</Button>
                    </Link>

                    <table className="table mt-5 border">
                        <thead>
                            <tr className="">
                                <th className="border">Leads</th>
                                <th className="border">Username</th>
                                <th className="border">phonenumber</th>
                                <th className="border">status</th>
                                <th>Edit</th>
                                <th>Delete</th>
                            </tr>
                        </thead>

                        <tbody>
                            {allUserData?.length > 0 ? (
                                allUserData?.map((users) => (
                                    <tr>
                                        <td className="border">{users.username}</td>
                                        <td className="border">{users.phonenumber}</td>
                                        <td className="border">{users.email}</td>
                                        <td className="border">{users.status}</td>
                                        <td><Link to={`/edit/leads/${users?._id}`}><i className="fa-solid fa-pen-to-square fa-xl" style={{color: "#080808;"}}></i></Link></td>
                                        <td><Link onClick={()=>removeLead(users?._id)}><i className="fa-solid fa-trash fa-xl" style={{color: "#f41901"}}></i></Link></td>
                                    </tr>
                                ))
                            ) : (
                                <div className="text-danger">No Leads Added</div>
                            )}
                        </tbody>
                    </table>
                </Col>
            </Row>

          
        </>
    );
}

export default Home;
