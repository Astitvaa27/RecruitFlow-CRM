import Candidate from "../models/Candidate.js";

// Get all candidates
export const getCandidates = async (req, res) => {
  try {
    const { search, stage } = req.query;

    let query = {
      createdBy: req.user._id,
    };

    if (search) {
      query.$or = [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },
        {
          skills: {
            $elemMatch: {
              $regex: search,
              $options: "i",
            },
          },
        },
      ];
    }

    if (stage) {
      query.stage = stage;
    }

    const candidates = await Candidate.find(query).sort({
      createdAt: -1,
    });

    res.json(candidates);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Add candidate
export const addCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.create({
      ...req.body,
      createdBy: req.user._id,
    });

    res.status(201).json(candidate);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update candidate
export const updateCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);

    if (!candidate) {
      return res.status(404).json({
        message: "Candidate not found",
      });
    }

    // Update any fields sent from frontend
    Object.assign(candidate, req.body);

    const updated = await candidate.save();

    res.json(updated);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete candidate
export const deleteCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);

    if (!candidate) {
      return res.status(404).json({
        message: "Candidate not found",
      });
    }

    await candidate.deleteOne();

    res.json({
      message: "Candidate deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get single candidate
export const getCandidateById = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);

    if (!candidate) {
      return res.status(404).json({
        message: "Candidate not found",
      });
    }

    res.json(candidate);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};