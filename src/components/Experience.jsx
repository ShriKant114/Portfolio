import React from 'react';
import CPP from '../assets/icon/CPP.svg';
import PYTHON from '../assets/icon/PYTHON.svg';
import SQL from '../assets/icon/sql.svg';
import LEETCODE from '../assets/icon/leetcode.svg';
import VSCODE from '../assets/icon/VSCODE.svg';
import NGINX from '../assets/icon/nginx.svg';
import REACTICON from '../assets/icon/react.svg';
import HTML from '../assets/icon/HTML.svg';
import JS from '../assets/icon/JS.svg';
import AWS from '../assets/icon/AWS.svg';
import CSS from '../assets/icon/CSS.svg';
import MYSQL from '../assets/icon/mysql.svg';
import POSTGRESQL from '../assets/icon/postgresql.svg';
import JAVA from '../assets/icon/java-original.svg';
import ORACLE from '../assets/icon/oracle.svg';
import FASTAPI from '../assets/icon/fastapi.svg';
import DOCKER from '../assets/icon/docker.svg';
import POSTMAN from '../assets/icon/postman.svg';
import UBUNTU from '../assets/icon/ubuntu.svg';

const Experience = () => {
    return (
        <section
            id="experience"
            className="flex flex-col justify-center items-center px-5 sm:px-10 md:px-25 py-6 mt-15"
        >

            <div className="mb-10 flex flex-col items-center text-center">
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">Skills</h2>
                <span
                    className="mt-5 h-px w-24 bg-gradient-to-r from-transparent via-[var(--main-color)] to-transparent"
                    aria-hidden="true"
                />
            </div>
            <div className="flex flex-wrap justify-center gap-6 max-w-6xl">
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={HTML} className="h-12 w-12 object-contain" alt="HTML" />
                    </div>
                    <p className="mt-2 text-sm text-center">HTML</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={CSS} className="h-12 w-12 object-contain" alt="CSS" />
                    </div>
                    <p className="mt-2 text-sm text-center">CSS</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={JS} className="h-12 w-12 object-contain" alt="JavaScript" />
                    </div>
                    <p className="mt-2 text-sm text-center">JavaScript</p>
                </div>
                {/* Node.js SVG */}
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" className="h-12 w-12" fill="currentColor" viewBox="0 0 48 48">
                            <path fill="currentColor" d="M17.204 19.122l-4.907 2.715C12.113 21.938 12 22.126 12 22.329v5.433c0 .203.113.39.297.492l4.908 2.717c.183.101.41.101.593 0l4.907-2.717C22.887 28.152 23 27.965 23 27.762v-5.433c0-.203-.113-.39-.297-.492l-4.906-2.715c-.092-.051-.195-.076-.297-.076-.103 0-.205.025-.297.076M42.451 24.013l-.818.452c-.031.017-.049.048-.049.082v.906c0 .034.019.065.049.082l.818.453c.031.017.068.017.099 0l.818-.453c.03-.017.049-.048.049-.082v-.906c0-.034-.019-.065-.05-.082l-.818-.452C42.534 24.004 42.517 24 42.5 24S42.466 24.004 42.451 24.013"></path>
                            <path d="M35.751,13.364l-2.389-1.333c-0.075-0.042-0.167-0.041-0.241,0.003 c-0.074,0.044-0.12,0.123-0.12,0.209L33,20.295l-2.203-1.219C30.705,19.025,30.602,19,30.5,19c-0.102,0-0.205,0.025-0.297,0.076 h0.001l-4.907,2.715C25.113,21.892,25,22.08,25,22.282v5.433c0,0.203,0.113,0.39,0.297,0.492l4.908,2.717 c0.183,0.101,0.41,0.101,0.593,0l4.907-2.717C35.887,28.106,36,27.918,36,27.715V13.788C36,13.612,35.904,13.45,35.751,13.364z M32.866,26.458l-2.23,1.235c-0.083,0.046-0.186,0.046-0.269,0l-2.231-1.235C28.051,26.412,28,26.326,28,26.234v-2.47 c0-0.092,0.051-0.177,0.135-0.224l2.231-1.234h-0.001c0.042-0.023,0.088-0.034,0.135-0.034c0.047,0,0.093,0.012,0.135,0.034 l2.23,1.234C32.949,23.587,33,23.673,33,23.765v2.47C33,26.326,32.949,26.412,32.866,26.458z"></path>
                            <path fill="#2e7d32" d="M17.204,19.122L12,27.762c0,0.203,0.113,0.39,0.297,0.492l4.908,2.717 c0.183,0.101,0.41,0.101,0.593,0L23,22.329c0-0.203-0.113-0.39-0.297-0.492l-4.906-2.715c-0.092-0.051-0.195-0.076-0.297-0.076 c-0.103,0-0.205,0.025-0.297,0.076"></path>
                            <path fill="#4caf50" d="M17.204,19.122l-4.907,2.715C12.113,21.938,12,22.126,12,22.329l5.204,8.642 c0.183,0.101,0.41,0.101,0.593,0l4.907-2.717C22.887,28.152,23,27.965,23,27.762l-5.203-8.64c-0.092-0.051-0.195-0.076-0.297-0.076 c-0.103,0-0.205,0.025-0.297,0.076"></path>
                            <path d="M47.703 21.791l-4.906-2.715C42.705 19.025 42.602 19 42.5 19c-.102 0-.205.025-.297.076h.001l-4.907 2.715C37.114 21.892 37 22.084 37 22.294v5.411c0 .209.114.402.297.503l4.908 2.717c.184.102.409.102.593 0l2.263-1.253c.207-.115.206-.412-.002-.526l-4.924-2.687C40.052 26.412 40 26.325 40 26.231v-2.466c0-.092.05-.177.13-.221l2.235-1.236h-.001c.042-.023.088-.034.135-.034.047 0 .093.012.135.034l2.235 1.237c.08.044.13.129.13.221v2.012c0 .086.046.166.121.209.075.042.167.042.242-.001l2.398-1.393c.148-.086.24-.245.24-.417v-1.88C48 22.085 47.886 21.892 47.703 21.791zM10.703 21.791l-4.906-2.715C5.705 19.025 5.602 19 5.5 19c-.102 0-.205.025-.297.076h.001l-4.907 2.715C.114 21.892 0 22.084 0 22.294v7.465c0 .086.046.166.121.209.075.042.167.042.242-.001l2.398-1.393C2.909 28.488 3 28.329 3 28.157v-4.393c0-.092.05-.177.13-.221l2.235-1.236H5.365c.042-.023.088-.034.135-.034.047 0 .093.012.135.034l2.235 1.237C7.95 23.588 8 23.673 8 23.765v4.393c0 .172.091.331.24.417l2.398 1.393c.075.043.167.043.242.001C10.954 29.925 11 29.845 11 29.759v-7.464C11 22.085 10.886 21.892 10.703 21.791z"></path>
                        </svg>
                    </div>
                    <p className="mt-2 text-sm text-center">Node.js</p>
                </div>
                {/* PostgreSQL SVG */}
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={POSTGRESQL} className="h-12 w-12 object-contain" alt="PostgreSQL" />
                    </div>
                    <p className="mt-2 text-sm text-center">PostgreSQL</p>
                </div>
                {/* React */}
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={REACTICON} className="h-12 w-12 object-contain" alt="React" />
                    </div>
                    <p className="mt-2 text-sm text-center">React</p>
                </div>
                {/* ExpressJS SVG */}
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <svg className="h-12 w-12" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                            <path
                                d="M49.729 11h-.85c-1.051 0-2.041.49-2.68 1.324l-8.7 11.377-8.7-11.377C28.162 11.49 27.171 11 26.121 11h-.85l10.971 14.346L25.036 40h.85c1.051 0 2.041-.49 2.679-1.324L37.5 26.992l8.935 11.684C47.073 39.51 48.063 40 49.114 40h.85L38.758 25.346 49.729 11zM21.289 34.242c-2.554 3.881-7.582 5.87-12.389 4.116C4.671 36.815 2 32.611 2 28.109L2 27h12v0h11l0-4.134c0-6.505-4.818-12.2-11.295-12.809C6.273 9.358 0 15.21 0 22.5l0 5.573c0 5.371 3.215 10.364 8.269 12.183 6.603 2.376 13.548-1.17 15.896-7.256 0 0 0 0 0 0h-.638C22.616 33 21.789 33.481 21.289 34.242zM2 22.5C2 16.71 6.71 12 12.5 12S23 16.71 23 22.5V25H2V22.5z"
                                fill="currentColor" />
                        </svg>
                    </div>
                    <p className="mt-2 text-sm text-center">ExpressJS</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={SQL} className="h-12 w-12 object-contain" alt="SQL" />
                    </div>
                    <p className="mt-2 text-sm text-center">SQL</p>
                </div>
                {/* AWS SVG */}
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="h-12 w-12" fill="currentColor">
                            <path fill=" currentColor"
                                d="M13.527,21.529c0,0.597,0.064,1.08,0.176,1.435c0.128,0.355,0.287,0.742,0.511,1.161 c0.08,0.129,0.112,0.258,0.112,0.371c0,0.161-0.096,0.322-0.303,0.484l-1.006,0.677c-0.144,0.097-0.287,0.145-0.415,0.145 c-0.16,0-0.319-0.081-0.479-0.226c-0.224-0.242-0.415-0.5-0.575-0.758c-0.16-0.274-0.319-0.58-0.495-0.951 c-1.245,1.483-2.81,2.225-4.694,2.225c-1.341,0-2.411-0.387-3.193-1.161s-1.181-1.806-1.181-3.096c0-1.37,0.479-2.483,1.453-3.321 s2.267-1.258,3.911-1.258c0.543,0,1.102,0.048,1.692,0.129s1.197,0.21,1.836,0.355v-1.177c0-1.225-0.255-2.08-0.75-2.58 c-0.511-0.5-1.373-0.742-2.602-0.742c-0.559,0-1.133,0.064-1.724,0.21c-0.591,0.145-1.165,0.322-1.724,0.548 c-0.255,0.113-0.447,0.177-0.559,0.21c-0.112,0.032-0.192,0.048-0.255,0.048c-0.224,0-0.335-0.161-0.335-0.5v-0.79 c0-0.258,0.032-0.451,0.112-0.564c0.08-0.113,0.224-0.226,0.447-0.339c0.559-0.29,1.229-0.532,2.012-0.726 c0.782-0.21,1.612-0.306,2.49-0.306c1.9,0,3.289,0.435,4.183,1.306c0.878,0.871,1.325,2.193,1.325,3.966v5.224H13.527z M7.045,23.979c0.527,0,1.07-0.097,1.644-0.29c0.575-0.193,1.086-0.548,1.517-1.032c0.255-0.306,0.447-0.645,0.543-1.032 c0.096-0.387,0.16-0.855,0.16-1.403v-0.677c-0.463-0.113-0.958-0.21-1.469-0.274c-0.511-0.064-1.006-0.097-1.501-0.097 c-1.07,0-1.852,0.21-2.379,0.645s-0.782,1.048-0.782,1.854c0,0.758,0.192,1.322,0.591,1.709 C5.752,23.786,6.311,23.979,7.045,23.979z M19.865,25.721c-0.287,0-0.479-0.048-0.607-0.161c-0.128-0.097-0.239-0.322-0.335-0.629 l-3.752-12.463c-0.096-0.322-0.144-0.532-0.144-0.645c0-0.258,0.128-0.403,0.383-0.403h1.565c0.303,0,0.511,0.048,0.623,0.161 c0.128,0.097,0.223,0.322,0.319,0.629l2.682,10.674l2.49-10.674c0.08-0.322,0.176-0.532,0.303-0.629 c0.128-0.097,0.351-0.161,0.639-0.161h1.277c0.303,0,0.511,0.048,0.639,0.161c0.128,0.097,0.239,0.322,0.303,0.629l2.522,10.803 l2.762-10.803c0.096-0.322,0.208-0.532,0.319-0.629c0.128-0.097,0.335-0.161,0.623-0.161h1.485c0.255,0,0.399,0.129,0.399,0.403 c0,0.081-0.016,0.161-0.032,0.258s-0.048,0.226-0.112,0.403l-3.847,12.463c-0.096,0.322-0.208,0.532-0.335,0.629 s-0.335,0.161-0.607,0.161h-1.373c-0.303,0-0.511-0.048-0.639-0.161c-0.128-0.113-0.239-0.322-0.303-0.645l-2.474-10.4 L22.18,24.915c-0.08,0.322-0.176,0.532-0.303,0.645c-0.128,0.113-0.351,0.161-0.639,0.161H19.865z M40.379,26.156 c-0.83,0-1.66-0.097-2.458-0.29c-0.798-0.193-1.421-0.403-1.836-0.645c-0.255-0.145-0.431-0.306-0.495-0.451 c-0.064-0.145-0.096-0.306-0.096-0.451v-0.822c0-0.339,0.128-0.5,0.367-0.5c0.096,0,0.192,0.016,0.287,0.048 c0.096,0.032,0.239,0.097,0.399,0.161c0.543,0.242,1.133,0.435,1.756,0.564c0.639,0.129,1.261,0.193,1.9,0.193 c1.006,0,1.788-0.177,2.331-0.532c0.543-0.355,0.83-0.871,0.83-1.532c0-0.451-0.144-0.822-0.431-1.129 c-0.287-0.306-0.83-0.58-1.612-0.838l-2.315-0.726c-1.165-0.371-2.027-0.919-2.554-1.645c-0.527-0.709-0.798-1.499-0.798-2.338 c0-0.677,0.144-1.274,0.431-1.79s0.671-0.967,1.149-1.322c0.479-0.371,1.022-0.645,1.66-0.838C39.533,11.081,40.203,11,40.906,11 c0.351,0,0.718,0.016,1.07,0.064c0.367,0.048,0.702,0.113,1.038,0.177c0.319,0.081,0.623,0.161,0.91,0.258s0.511,0.193,0.671,0.29 c0.224,0.129,0.383,0.258,0.479,0.403c0.096,0.129,0.144,0.306,0.144,0.532v0.758c0,0.339-0.128,0.516-0.367,0.516 c-0.128,0-0.335-0.064-0.607-0.193c-0.91-0.419-1.932-0.629-3.065-0.629c-0.91,0-1.628,0.145-2.123,0.451 c-0.495,0.306-0.75,0.774-0.75,1.435c0,0.451,0.16,0.838,0.479,1.145c0.319,0.306,0.91,0.613,1.756,0.887l2.267,0.726 c1.149,0.371,1.98,0.887,2.474,1.548s0.734,1.419,0.734,2.257c0,0.693-0.144,1.322-0.415,1.87 c-0.287,0.548-0.671,1.032-1.165,1.419c-0.495,0.403-1.086,0.693-1.772,0.903C41.943,26.043,41.193,26.156,40.379,26.156z" />
                            <path fill="#f90"
                                d="M43.396,33.992c-5.252,3.918-12.883,5.998-19.445,5.998c-9.195,0-17.481-3.434-23.739-9.142 c-0.495-0.451-0.048-1.064,0.543-0.709c6.769,3.966,15.118,6.369,23.755,6.369c5.827,0,12.229-1.225,18.119-3.741 C43.508,32.364,44.258,33.347,43.396,33.992z M45.583,31.477c-0.671-0.871-4.438-0.419-6.146-0.21 c-0.511,0.064-0.591-0.387-0.128-0.726c3.001-2.128,7.934-1.516,8.509-0.806c0.575,0.726-0.16,5.708-2.969,8.094 c-0.431,0.371-0.846,0.177-0.655-0.306C44.833,35.927,46.254,32.331,45.583,31.477z" />
                        </svg>
                    </div>
                    <p className="mt-2 text-sm text-center">AWS</p>
                </div>
                {/* Oracle Cloud SVG */}
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={ORACLE} className="h-12 w-12 object-contain" alt="Oracle Cloud" />
                    </div>
                    <p className="mt-2 text-sm text-center">Oracle Cloud</p>
                </div>
                {/* Docker SVG */}
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={DOCKER} className="h-12 w-12 object-contain" alt="Docker" />
                    </div>
                    <p className="mt-2 text-sm text-center">Docker</p>
                </div>
                {/* Ubuntu SVG */}
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={UBUNTU} className="h-12 w-12 object-contain" alt="Ubuntu" />
                    </div>
                    <p className="mt-2 text-sm text-center">Ubuntu</p>
                </div>
                {/* FastAPI SVG */}
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={FASTAPI} className="h-12 w-12 object-contain" alt="FastAPI" />
                    </div>
                    <p className="mt-2 text-sm text-center">FastAPI</p>
                </div>
                {/* Postman SVG */}
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={POSTMAN} className="h-12 w-12 object-contain" alt="Postman" />
                    </div>
                    <p className="mt-2 text-sm text-center">Postman</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={CPP} className="h-12 w-12 object-contain" alt="C++" />
                    </div>
                    <p className="mt-2 text-sm text-center">C++</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={PYTHON} className="h-12 w-12 object-contain" alt="Python" />
                    </div>
                    <p className="mt-2 text-sm text-center">Python</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={MYSQL} className="h-12 w-12 object-contain" alt="MySQL" />
                    </div>
                    <p className="mt-2 text-sm text-center">MySQL</p>
                </div>
                {/* Java SVG */}
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={JAVA} className="h-12 w-12 object-contain" alt="Java" />
                    </div>
                    <p className="mt-2 text-sm text-center">Java</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={LEETCODE} className="h-12 w-12 object-contain" alt="LeetCode" />
                    </div>
                    <p className="mt-2 text-sm text-center">LeetCode</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={VSCODE} className="h-12 w-12 object-contain" alt="VS Code" />
                    </div>
                    <p className="mt-2 text-sm text-center">VS Code</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 flex items-center justify-center transition-transform duration-300 hover:scale-125">
                        <img src={NGINX} className="h-12 w-12 object-contain" alt="Nginx" />
                    </div>
                    <p className="mt-2 text-sm text-center">Nginx</p>
                </div>
            </div>
        </section>
    );

};


export default Experience;


