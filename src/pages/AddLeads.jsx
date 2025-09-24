import React, { useState } from "react";
import { Button } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import { addUserapi } from "../services/allapi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";


function AddLeads() {
    const navigate=useNavigate()
    const [user, setUser] = useState({ username: "", email: "", phonenumber: "", status: "", address: "" });

    const handleAdd = async () => {
        const regex = /^[0-9]*$/;
        const { email, phonenumber} = user;
        if (user) {
            if (email.endsWith("@gmail.com") && regex.test(phonenumber)) {
                try {
                    const result = await addUserapi(user);
                    if (result.status == 200) {
                        toast.success("Lead Added Successfully");
                        navigate('/')
                    }
                } catch (error) {
                    console.log(error);
                }
            } else {
                toast.error("Enter Correct Details");
            }
        } else {
            toast.error("Enter All Details");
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
                            onChange={(e) => setUser({ ...user, username: e.target.value })}
                        />
                    </InputGroup>
                    <InputGroup size="lg">
                        <Form.Control
                            aria-label="Large"
                            aria-describedby="inputGroup-sizing-sm"
                            placeholder="Phone Number"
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
                            onChange={(e) => setUser({ ...user, email: e.target.value })}
                        />
                    </InputGroup>
                    <InputGroup size="lg">
                        <Form.Control
                            aria-label="Large"
                            aria-describedby="inputGroup-sizing-sm"
                            placeholder="status"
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
                            onChange={(e) => setUser({ ...user, address: e.target.value })}
                        />
                    </InputGroup>
                    <InputGroup size="lg">
                        <Form.Control aria-label="Large" aria-describedby="inputGroup-sizing-sm" />
                    </InputGroup>
                    <Button className="fw-bold fs-4" onClick={handleAdd}>
                        {" "}
                        ADD LEAD
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default AddLeads;
