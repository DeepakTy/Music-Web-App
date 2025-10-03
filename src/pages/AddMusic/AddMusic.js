import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./AddMusic.scss";

const AddMusic = () => {

    const navigate = useNavigate();
    const initialValues = {
        artistName: "", collectionName: "", year: "", country: "",
        censorName: "", released: "", trackCount: "", trackName: "", trackPrice: "",
        collectionPrice: "", trackNumber: ""
    };
    const [formValues, setFormValues] = useState(initialValues);
    const [formErrors, setFormErrors] = useState({});
    const [isSubmit, setIsSubmit] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormValues({ ...formValues, [name]: value });
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormErrors(validate(formValues));
        setIsSubmit(true);

        if (validate(formValues)) {
            navigate("/dashboard");
        }
    };

    useEffect(() => {
        if (Object.keys(formErrors).length === 0 && isSubmit) {
        }
    }, [formErrors])

    const validate = (values) => {
        const errors = {};

        if (!values.artistName) {
            errors.artistName = "ArtistName is required";
        } else if (values.artistName.length < 1) {
            errors.artistName = "ArtistName must be more than 1 Characters"
        }

        if (!values.collectionName) {
            errors.collectionName = "Collection is required";
        } else if (values.collectionName.length < 1) {
            errors.collectionName = "Collection must be more than 1 Characters"
        }

        if (!values.year) {
            errors.year = "Year is required";
        } else if (values.year.length < 4) {
            errors.year = "Year must be more than 4 Characters"
        }

        if (!values.country) {
            errors.country = "country is required";
        } else if (values.country.length < 2) {
            errors.country = "country must be more than 2 Characters"
        }

        if (!values.censorName) {
            errors.censorName = "CensorName is required";
        } else if (values.censorName.length < 1) {
            errors.censorName = "CensorName must be more than 2 Characters"
        }

        if (!values.released) {
            errors.released = "Released Date is required";
        } else if (values.released.length < 4) {
            errors.released = "Released Date must be more than 4 Characters"
        }

        if (!values.trackCount) {
            errors.trackCount = "trackCount is required";
        } else if (values.trackCount.length < 1) {
            errors.trackCount = "trackCount must be more than 1 Characters"
        }

        if (!values.trackName) {
            errors.trackName = "trackName is required";
        } else if (values.trackName.length < 2) {
            errors.trackName = "trackName must be more than 2 Characters"
        }

        if (!values.trackPrice) {
            errors.trackPrice = "trackPrice is required";
        } else if (values.trackPrice.length < 1) {
            errors.trackPrice = "trackPrice must be more than 1 Characters"
        }

        if (!values.collectionPrice) {
            errors.collectionPrice = "collectionPrice is required";
        } else if (values.collectionPrice.length < 1) {
            errors.collectionPrice = "collectionPrice must be more than 1 Characters"
        }

        if (!values.trackNumber) {
            errors.trackNumber = "trackNumber is required";
        } else if (values.trackNumber.length < 1) {
            errors.trackNumber = "trackNumber must be more than 1 Characters"
        }

        return errors;
    }

    return (
        <div className="full-containers">
            <div className="base-containers">

                <div className="header">Add-Music</div>
                <div className="content">

                    <form onSubmit={handleSubmit}>
                        <div className="form">
                            <div className="form-group">
                                <input type="text" name="artistName" placeholder="Artist Name" value={formValues.artistName} onChange={handleChange} />
                                <p className="errorField">{formErrors.artistName}</p>
                            </div>

                            <div className="form-group">
                                <input type="text" name="collectionName" placeholder="Collection Name" value={formValues.collectionName} onChange={handleChange} />
                                <p className="errorField">{formErrors.collectionName}</p>
                            </div>

                            <div className="form-group">
                                <input type="text" name="year" placeholder="Year" value={formValues.year} onChange={handleChange} />
                                <p className="errorField">{formErrors.year}</p>
                            </div>

                            <div className="form-group">
                                <input type="text" name="country" placeholder="Country" value={formValues.country} onChange={handleChange} />
                                <p className="errorField">{formErrors.country}</p>
                            </div>

                            <div className="form-group">
                                <input type="text" name="censorName" placeholder="Censor Name" value={formValues.censorName} onChange={handleChange} />
                                <p className="errorField">{formErrors.censorName}</p>
                            </div>

                            <div className="form-group">
                                <input type="text" name="released" placeholder="Released" value={formValues.released} onChange={handleChange} />
                                <p className="errorField">{formErrors.released}</p>
                            </div>

                            <div className="form-group">
                                <input type="text" name="trackCount" placeholder="Track Count" value={formValues.trackCount} onChange={handleChange} />
                                <p className="errorField">{formErrors.trackCount}</p>
                            </div>

                            <div className="form-group">
                                <input type="text" name="trackName" placeholder="Track Name" value={formValues.trackName} onChange={handleChange} />
                                <p className="errorField">{formErrors.trackName}</p>
                            </div>

                            <div className="form-group">
                                <input type="text" name="trackPrice" placeholder="Track Price" value={formValues.trackPrice} onChange={handleChange} />
                                <p className="errorField">{formErrors.trackPrice}</p>
                            </div>

                            <div className="form-group">
                                <input type="text" name="collectionPrice" placeholder="Collection Price" value={formValues.collectionPrice} onChange={handleChange} />
                                <p className="errorField">{formErrors.collectionPrice}</p>
                            </div>

                            <div className="form-group">
                                <input type="text" name="trackNumber" placeholder="trackNumber" value={formValues.trackNumber} onChange={handleChange} />
                                <p className="errorField">{formErrors.trackNumber}</p>
                            </div>

                            <div className="footer">
                                <button className="btn" >
                                    Create
                                </button>
                            </div>

                        </div>

                    </form>

                </div>


            </div>
        </div>
    );
}

export default AddMusic;