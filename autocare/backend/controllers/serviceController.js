const Service = require('../models/Service');

const getServices    = async (req, res) => res.json(await Service.find({ isAvailable: true }));
const getAllServices  = async (req, res) => res.json(await Service.find());

const createService = async (req, res) => {
  try   { res.status(201).json(await Service.create(req.body)); }
  catch (err) { res.status(400).json({ message: err.message }); }
};

const updateService = async (req, res) => {
  try   { res.json(await Service.findByIdAndUpdate(req.params.id, req.body, { new: true })); }
  catch (err) { res.status(400).json({ message: err.message }); }
};

const deleteService = async (req, res) => {
  await Service.findByIdAndDelete(req.params.id);
  res.json({ message: 'Service deleted' });
};

module.exports = { getServices, getAllServices, createService, updateService, deleteService };