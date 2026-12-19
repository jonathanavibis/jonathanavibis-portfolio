import dbConnect from '@/lib/mongodb';
import Project from '@/models/Project';
import { getProjectsFromDB } from '@/lib/getProjects';
import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const projects = await getProjectsFromDB();
    return NextResponse.json({ success: true, data: projects }, { status: 200 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const body = await request.json();

    if (!body.title || !body.desc || !body.img || !body.category) {
      return NextResponse.json(
        {
          success: false,
          error: 'Please provide title, desc, img, and category',
        },
        { status: 400 }
      );
    }

    const newProject = await Project.create({
      title: body.title,
      desc: body.desc,
      longDesc: body.longDesc || body.desc,
      img: body.img,
      link: body.link || '#',
      isLatest: Boolean(body.isLatest ?? true),
      category: body.category,
      tags: Array.isArray(body.tags) ? body.tags : [],
      order: typeof body.order === 'number' ? body.order : undefined,
    });

    return NextResponse.json({ success: true, data: newProject }, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    console.error('Project save error:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
