const Incident = require('../models/Incident');

const getIncidents = async (req, res, next) => {
  try {
    const { status, severity, search } = req.query;
    const filter = {};

    if (status && status !== 'All') filter.status = status;
    if (severity && severity !== 'All') filter.severity = severity;
    if (search && search.trim()) {
      filter.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { serviceName: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    const incidents = await Incident.find(filter).sort({ createdAt: -1 });

    const allIncidents = await Incident.find({}, 'status severity');
    const summary = {
      total: allIncidents.length,
      active: allIncidents.filter((i) => i.status !== 'Resolved').length,
      critical: allIncidents.filter((i) => i.severity === 'Critical' && i.status !== 'Resolved').length,
      resolved: allIncidents.filter((i) => i.status === 'Resolved').length,
    };

    res.status(200).json({ incidents, summary });
  } catch (error) {
    next(error);
  }
};

const createIncident = async (req, res, next) => {
  try {
    const { title, serviceName, severity, status, description } = req.body;
    const incident = await Incident.create({
      title,
      serviceName,
      severity,
      status,
      description,
    });
    res.status(201).json(incident);
  } catch (error) {
    next(error);
  }
};

const updateIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!incident) {
      res.status(404);
      throw new Error('Incident not found');
    }

    res.status(200).json(incident);
  } catch (error) {
    next(error);
  }
};

const deleteIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);

    if (!incident) {
      res.status(404);
      throw new Error('Incident not found');
    }

    res.status(200).json({ message: 'Incident deleted', id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getIncidents,
  createIncident,
  updateIncident,
  deleteIncident,
};
