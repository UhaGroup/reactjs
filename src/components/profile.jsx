import React from "react";

function Avatar({person , size}) {
    return (
        <img 
            className="avatar"
            src={person.imageUrl}
            alt={person.name}
            width={size}
            height={size}
        />
    );
}

function Card({children}) {
    return (
    <div style={{ border : '1px solid #ccc' , padding: '12px' , borderRadius: '8px'}}>
        {children}
    </div>
    );
}

export default function Profile() {
    const scientist = {
        name: "Katsuko Sruhashi",
        imageUrl: "https://react.dev/images/docs/scientists/7vQD0fPs.jpg"
    };

    return (
        <Card>
            <h2>{scientist.name}</h2>
            <Avatar size={100} person={scientist} />
        </Card>
    );
}