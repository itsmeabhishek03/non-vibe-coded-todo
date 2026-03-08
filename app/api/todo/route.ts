/* eslint-disable @typescript-eslint/no-explicit-any */
import connectDB from "@/lib/db";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { Todo } from "@/models/todo.model";

//POST TODO
export async function POST(request: NextRequest) {
  await connectDB()
  const { desc , status } = await request.json()
  if(!desc || !status) {
    return NextResponse.json({message: "Description and status are required"}, {status: 400})
  }
  const todo = await Todo.create({
    desc: desc.toLowerCase(),
    status: status.toLowerCase()
  })

  return NextResponse.json({
    success: true,
    message: "Todo created successfully",
    data: todo,
  });
}

//GET all TODO's
export async function GET(response:NextResponse) {
    await connectDB()
    const todo = await Todo.find({})
    return NextResponse.json({
        success: true,
        message: "All todo listed",
        data: todo
    })
}

//Update TODO
export async function PUT(request: NextRequest) {
  await connectDB();

  const { id, desc, status } = await request.json();

  if (!id) {
    return NextResponse.json(
      { message: "Todo not found" },
      { status: 400 }
    );
  }

  if (!desc && !status) {
    return NextResponse.json(
      { message: "Either desc or status is required" },
      { status: 400 }
    );
  }

  const updateData: any = {};

  if (desc) updateData.desc = desc;
  if (status) updateData.status = status;

  const todo = await Todo.findByIdAndUpdate(id, updateData, { new: true });

  return NextResponse.json({
    success: true,
    message: "Todo updated successfully",
    data: todo,
  });
}


//Delete TODO
export async function DELETE(request: NextRequest) {
  await connectDB();
    const { id } = await request.json();
    if (!id) {
        return NextResponse.json({ message: "Todo not found" }, { status: 400 });
    }
    await Todo.findByIdAndDelete(id);
    return NextResponse.json({
        success: true,
        message: "Todo deleted successfully",
    });
}