"use client";

export default function Header() {
    return (
        <section className="header flex flex-col relative z-10">
            <div className="header-section flex flex-row justify-between items-center m-8">
                <h1 className="header-title text-lg font-bold">Shreyas Kulkarni</h1>
                <ul className="nav-list flex flex-row text-sm font-bold">
                    <li onClick={() => {
                        document.getElementById("home")?.scrollIntoView({
                            behavior: "smooth",
                        });
                    }} className="nav-item ml-8">Home</li>
                    <li onClick={() => {
                        document.getElementById("about")?.scrollIntoView({
                            behavior: "smooth",
                        });
                    }} className="nav-item ml-8">About Me</li>
                    <li onClick={() => {
                        document.getElementById("experience")?.scrollIntoView({
                            behavior: "smooth",
                        });
                    }} className="nav-item ml-8">Experience</li>
                    {/*<li className="nav-item ml-8">Projects</li>
                <li className="nav-item ml-8">Artwork</li>*/}
                    <li onClick={() => {
                        document.getElementById("contact")?.scrollIntoView({
                            behavior: "smooth",
                        });
                    }} className="nav-item ml-8">Contact</li>
                </ul>
            </div>
        </section>
    )
}