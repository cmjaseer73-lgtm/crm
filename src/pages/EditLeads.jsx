import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import { useNavigate, useParams } from "react-router-dom";
import { edittheUserInfoapi, gettheUserInfoapi } from "../services/allapi";


function EditLeads() {
    const navigate=useNavigate()
    const { id } = useParams();
    const [user, setUser] = useState({ username: "", phonenumber: "", email: "", address: "", status: "" });

    useEffect(() => {
        GetUser(id);
    }, []);

    const GetUser = async (id) => {
        try {
            const result = await gettheUserInfoapi(id);
            setUser(result.data);
        } catch (error) {
            console.log(error);
        }
    };

    const editUserInfo = async (id) => {
        if (user) {
            try {
                const updatedUserInfo = await edittheUserInfoapi(id, user);
                console.log(updatedUserInfo);
                if(updatedUserInfo.status==200){
                    navigate('/')
                }
            } catch (error) {
                console.log(error);
            }
        }
    };

    return (
        <div>
            <div className="mx-80 my-30">
                <div className="grid grid-flow-col grid-rows-1 gap-4 my-5 mx-5" style={{ width: "800px" }}>
                    <InputGroup size="lg">
                        <Form.Control
                            aria-label="Large"
                            aria-describedby="inputGroup-sizing-sm"
                            placeholder="name"
                            value={user.username}
                            onChange={(e) => setUser({ ...user, username: e.target.value })}
                        />
                    </InputGroup>
                    <InputGroup size="lg">
                        <Form.Control
                            aria-label="Large"
                            aria-describedby="inputGroup-sizing-sm"
                            placeholder="Phone Number"
                            value={user.phonenumber}
                            onChange={(e) => setUser({ ...user, phonenumber: e.target.value })}
                        />
                    </InputGroup>
                </div>

                <div className="grid grid-flow-col grid-rows-1 gap-4 mb-5 mx-5" style={{ width: "800px" }}>
                    <InputGroup size="lg">
                        <Form.Control
                            aria-label="Large"
                            aria-describedby="inputGroup-sizing-sm"
                            placeholder="Email"
                            value={user.email}
                            onChange={(e) => setUser({ ...user, email: e.target.value })}
                        />
                    </InputGroup>
                    <InputGroup size="lg">
                        <Form.Control
                            aria-label="Large"
                            aria-describedby="inputGroup-sizing-sm"
                            placeholder="status"
                            value={user.status}
                            onChange={(e) => setUser({ ...user, status: e.target.value })}
                        />
                    </InputGroup>
                </div>

                <div className="grid grid-flow-row grid-col-2 gap-4 mb-5 mx-5 " style={{ width: "800px" }}>
                    <InputGroup size="lg">
                        <Form.Control
                            as="textarea"
                            aria-label="With textarea"
                            placeholder="Address"
                            value={user.address}
                            onChange={(e) => setUser({ ...user, address: e.target.value })}
                        />
                    </InputGroup>
                    <InputGroup size="lg">
                        <Form.Control aria-label="Large" aria-describedby="inputGroup-sizing-sm" />
                    </InputGroup>
                    <Button className="fw-bold fs-4" onClick={() => editUserInfo(id)}>
                        {" "}
                        Update LEAD
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default EditLeads;
