import React from "react";
import { Button, Form } from "react-bootstrap";
import { X, Star, ChartNoAxesColumn, CircleDollarSign, FolderOpen, ListFilterPlus, Search } from "lucide-react";

const CourseSidebar = ({
    searchTerm, setSearchTerm,
    category, setCategory,
    difficulty, setDifficulty,
    maxPrice, setMaxPrice,
    clearFilters,
    rating, setRating
}) => {
    const categories = ["", "Accounting", "Taxation", "Law"];
    const difficulties = ["", "Beginner", "Intermediate", "Advanced"];
    const prices = [0, 1000, 5000, 10000, 20000];

    return (
        <aside className="p-3 bg-white shadow-sm rounded border-end border-top border-dark pe-4">
            <h5 className="text-dark mb-3">  <ListFilterPlus size={20} /> Filter Courses</h5>

            {/* Search */}
            <Form.Group controlId="search" className="mb-4">
                <div className="input-group">
                    <span className="input-group-text bg-white border-end-0">
                        <Search size={16} />
                    </span>
                    <Form.Control
                        type="text"
                        placeholder="Search courses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="border-start-0"
                    />
                </div>
            </Form.Group>


            <hr className="my-4" /> {/* 👈 Horizontal line */}

            {/* Category */}
            <div className="mb-4">
                <strong className="d-block mb-2">  <FolderOpen size={20} /> Category</strong>
                <div className="d-flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <Button
                            key={cat}
                            variant={category === cat ? "dark" : "outline-dark"}
                            className="rounded-pill d-flex align-items-center gap-2"
                            onClick={() => setCategory(cat)}
                        >
                            {category === cat && <span className="dot" />}
                            {cat === "" ? "All" : cat}
                        </Button>
                    ))}
                </div>
            </div>

            <hr className="my-4" /> {/* 👈 Horizontal line */}

            {/* Difficulty */}
            <div className="mb-4">
                <strong className="d-block mb-2"> <ChartNoAxesColumn size={20} /> Difficulty</strong>
                <div className="d-flex flex-wrap gap-2">
                    {difficulties.map((level) => (
                        <Button
                            key={level}
                            variant={difficulty === level ? "dark" : "outline-dark"}
                            className="rounded-pill d-flex align-items-center gap-2"
                            onClick={() => setDifficulty(level)}
                        >
                            {difficulty === level && <span className="dot" />}
                            {level === "" ? "All" : level}
                        </Button>
                    ))}
                </div>
            </div>

            <hr className="my-4" /> {/* 👈 Horizontal line */}

            {/* Price */}
            <div className="mb-4">
                <strong className="d-block mb-2"> <CircleDollarSign size={20} /> Price</strong>
                <div className="d-flex flex-column gap-2">
                    {prices.map((price) => (
                        <Button
                            key={price}
                            variant={parseInt(maxPrice) === price ? "dark" : "outline-dark"}
                            className="rounded-pill d-flex justify-content-between align-items-center"
                            onClick={() => setMaxPrice(price)}
                        >
                            <span>{price === 0 ? "Any Price" : `Up to Rs. ${price}`}</span>
                            {parseInt(maxPrice) === price && <span className="dot" />}
                        </Button>
                    ))}
                </div>
            </div>

            {/* Ratings */}
            <div className="mb-4">
                <strong className="d-block mb-2">
                    <Star size={20} /> Rating
                </strong>
                <div className="d-flex flex-wrap gap-2">
                    {[0, 1, 2, 3, 4, 5].map((ratingVal) => (
                        <Button
                            key={ratingVal}
                            variant={rating === ratingVal ? "dark" : "outline-dark"}
                            className="rounded-pill d-flex align-items-center gap-1"
                            onClick={() => setRating(ratingVal)}
                        >
                            {[...Array(5)].map((_, index) => (
                                <Star
                                    key={index}
                                    size={16}
                                    fill={index < ratingVal ? "#ffc107" : "none"}
                                    stroke="#000" // Always black border
                                />
                            ))}
                            {ratingVal === 0 && <span>All</span>}
                        </Button>
                    ))}
                </div>
            </div>

            <hr className="my-4" /> {/* 👈 Horizontal line */}

            {/* Clear */}
            <Button
                variant="outline-dark"
                className="w-100 d-flex align-items-center justify-content-center gap-2 mt-2"
                onClick={clearFilters}
            >
                <X size={18} /> Clear All
            </Button>

            {/* Circle dot style */}
            <style jsx>{`
        .dot {
          display: inline-block;
          width: 8px;
          height: 8px;
          background-color: white;
          border-radius: 50%;
        }
      `}</style>
        </aside>
    );
};

export default CourseSidebar;
