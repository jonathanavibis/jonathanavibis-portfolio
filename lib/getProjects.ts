import dbConnect from '@/lib/mongodb';
import Project from '@/models/Project';
import { DEFAULT_PROJECTS, ProjectItem } from '@/lib/projectsData';

export async function getProjectsFromDB(): Promise<ProjectItem[]> {
  try {
    await dbConnect();
    const projects = await Project.find({})
      .sort({ order: 1, _id: -1 })
      .lean();

    if (projects.length === 0) {
      await Project.insertMany(DEFAULT_PROJECTS);
      return DEFAULT_PROJECTS;
    }

    return projects.map((doc) => ({
      _id: String(doc._id),
      title: String(doc.title),
      desc: String(doc.desc),
      longDesc: String(doc.longDesc || doc.desc),
      img: String(doc.img),
      link: String(doc.link || '#'),
      isLatest: Boolean(doc.isLatest),
      category: String(doc.category || 'Web Application'),
      tags: Array.isArray(doc.tags) ? doc.tags.map(String) : [],
      order: typeof doc.order === 'number' ? doc.order : undefined,
    }));
  } catch (error) {
    console.error('Failed to fetch projects from MongoDB, using fallback:', error);
    return DEFAULT_PROJECTS;
  }
}
