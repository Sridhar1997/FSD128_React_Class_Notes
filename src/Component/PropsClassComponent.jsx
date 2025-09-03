import React from "react";

class PropsClassComponent extends React.Component {
    render() {
        return (
            <>
                <p>Welcome {this.props.name} - {this.props.skill}</p>
            </>
        )
    }
}
export default PropsClassComponent