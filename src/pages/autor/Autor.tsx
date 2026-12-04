import GitHubUser from "../../components/GitHubUser/GitHubUser";

const estiloPersonalizado = {
    color: "white"
};
const Autor = () => {
    return (
        <>
            <div style={estiloPersonalizado}></div>
            <GitHubUser username = "jplmm" />
        </>
    );
}
export default Autor;