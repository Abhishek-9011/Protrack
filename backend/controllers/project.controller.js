import { Project } from "../models/project.model";

export const createProject = async (req, res) => {
  try {
    const userId = req.id;

    if (userId.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to create projects",
      });
    }

    const {
      title,
      description,
      objective,
      status,
      startDate,
      dueDate,
      teamMembers,
      completedAt, // Added completedAt to extraction
    } = req.body;

    const newProject = await Project.create({
      title,
      description,
      objective,
      status,
      startDate,
      dueDate,
      completedAt,
      teamMembers,
      createdBy: userId, // or req.user._id if you have full user object
    });

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: newProject, // Fixed: using newProject instead of undefined 'data'
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Some error occurred: " + error.message,
    });
  }
};

export const getProjects = async (req, res) => {
  try {
    const userId = req.id;
    const projects = await Project.find({ createdBy: userId });

    return res.status(200).json({
      success: true,
      message: "Projects fetched successfully",
      data: projects,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Some error occurred: " + error.message,
    });
  }
};

export const updateProject = async (req, res) => {
  try {
    const user = req.id; // assuming req.id contains full user object (with role)
    const projectId = req.params.id; // should be req.params.id, not req.params

    // Only admin can update
    if (user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update projects",
      });
    }

    const {
      title,
      description,
      objective,
      status,
      startDate,
      dueDate,
      teamMembers,
      completedAt,
    } = req.body;

    // Collect fields dynamically
    const updateFields = {};
    if (title) updateFields.title = title;
    if (description) updateFields.description = description;
    if (objective) updateFields.objective = objective;
    if (status) updateFields.status = status;
    if (startDate) updateFields.startDate = startDate;
    if (dueDate) updateFields.dueDate = dueDate;
    if (completedAt) updateFields.completedAt = completedAt;
    if (teamMembers) updateFields.teamMembers = teamMembers;

    const updatedProject = await Project.findByIdAndUpdate(
      projectId,
      { $set: updateFields },
      { new: true } // return updated doc
    );

    if (!updatedProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      data: updatedProject,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Some error occurred: " + error.message,
    });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const user = req.id; // assuming req.id contains full user object (with role)
    const projectId = req.params.id;

    // Only admin can delete projects (you can extend this if creator should also be able to delete)
    if (user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete projects",
      });
    }

    const deletedProject = await Project.findByIdAndDelete(projectId);

    if (!deletedProject) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Some error occurred: " + error.message,
    });
  }
};