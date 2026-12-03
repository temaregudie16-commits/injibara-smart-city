const {
  createContactService,
} = require("../../application/services/contact.service");
const {
  contactMessageRepository,
} = require("../../infrastructure/repositories/postgres-contact-message.repository");

const contactService = createContactService(contactMessageRepository);

// Public: receive a citizen's contact message
async function submit(req, res) {
  const data = await contactService.submit(req.validatedBody);

  res.status(201).json({
    success: true,
    message: "Your message was received.",
    data,
  });
}

// Admin: list messages with filters and pagination
async function list(req, res) {
  const result = await contactService.list({
    search: req.query.search?.trim() || "",
    status: req.query.status || "",
    limit: Math.min(Number.parseInt(req.query.limit, 10) || 20, 100),
    offset: Math.max(Number.parseInt(req.query.offset, 10) || 0, 0),
  });

  res.status(200).json({
    success: true,
    data: result,
  });
}

// Admin: get message statistics
async function getStatistics(_req, res) {
  const data = await contactService.getStatistics();

  res.status(200).json({
    success: true,
    data,
  });
}

// Admin: view one message
async function getById(req, res) {
  const data = await contactService.getById(req.params.id);

  res.status(200).json({
    success: true,
    data,
  });
}

// Admin: update message status
async function updateStatus(req, res) {
  const data = await contactService.updateStatus(
    req.params.id,
    req.validatedBody.status,
  );

  res.status(200).json({
    success: true,
    message: "Contact message status updated.",
    data,
  });
}

module.exports = {
  submit,
  list,
  getStatistics,
  getById,
  updateStatus,
};
