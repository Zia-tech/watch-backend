const Watch= require('../model/watch.model');

const createWatch = async (req, res) => {
    try {
        const watch = new Watch(req.body);
        await watch.save();
        res.status(201).json({
            success: true,
            message: 'watch created successfully',
            data: watch,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error creating watch',
            data: error,
        });
    }
};

const getAllWatch = async (req, res) => {
    try {
        const watch = await Watch.find();
        res.status(200).json({
            success: true,
            message: 'Watch retrieved successfully',
            data: watch,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error retrieving watch',
            data: error,
        });
    }
};

  const getWatchById= async (req,res) => {
    try{
        const watch= await Watch.findById(req.params.id);

    
    if (!watch) {
        return res.status(404).json({
            success:false,
            message:'watch not found',
        })
    }
    res.status(200).json({
        sucess:true,
        message:'watch retrieved successfully',
        data:watch,
    });

    
  } catch (error) {
    res.status(400).json({
        success: false,
        message: 'error retrieving watch',
        data: error
    })
  };
  }
const updateWatch = async (req, res) => {
    try {
        const watch = await Watch.findByIdAndUpdate(req.params.id ,req.body, {new: true});
        if (!watch) {
            return res.status(404).json({
                success: false,
                message: 'Watch not found',
            });
        }
        res.status(200).json({
            success: true,
            message: 'Watch updated successfully',
            data: watch,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error updating watch',
            data: error,
        });
    }
};
const deleteWatch = async (req, res) => {
    try {
        const watch = await Watch.findByIdAndDelete(req.params.id);
        if (!watch) {
            return res.status(404).json({
                success: false,
                message: 'Watch not found',
            });
        }
        res.status(200).json({
            success: true,
            message: 'Watch deleted successfully',
            data: watch,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Error deleting watch',
            data: error,
        });
    }
};
module.exports = {
    createWatch,
    getAllWatch,
    getWatchById,
    updateWatch,
    deleteWatch,
};
